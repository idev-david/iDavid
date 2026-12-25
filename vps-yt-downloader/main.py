import os
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, HttpUrl
import yt_dlp

app = FastAPI(title="iDavid YouTube Metadata API (Zero VPS Load)", version="3.0.0")

allowed_origins = os.getenv("ALLOWED_ORIGINS", "*").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in allowed_origins if o.strip()],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

COOKIES_FILE = os.getenv("YT_COOKIES_FILE", "").strip()
PROXY_URL = os.getenv("YT_PROXY_URL", "").strip()


class InfoRequest(BaseModel):
    url: HttpUrl


def base_ydl_opts(use_fallback_clients: bool = False) -> dict:
    opts: dict = {
        "quiet": True,
        "no_warnings": True,
        "noplaylist": True,
        "remote_components": ["ejs:github"],
        "ignore_no_formats_error": True,
    }
    if Path("/usr/local/bin/deno").is_file():
        opts["js_runtimes"] = {"deno": {"path": "/usr/local/bin/deno"}}
    if use_fallback_clients:
        opts["extractor_args"] = {
            "youtube": {
                "player_client": ["web_safari", "web"],
            }
        }
    if COOKIES_FILE and Path(COOKIES_FILE).is_file():
        opts["cookiefile"] = COOKIES_FILE
    if PROXY_URL:
        opts["proxy"] = PROXY_URL
    return opts


def quality_tag(height: int) -> str:
    if height >= 2160:
        return "4K"
    if height >= 1440:
        return "QHD"
    if height >= 1080:
        return "FHD"
    if height >= 720:
        return "HD"
    return "SD"


def size_mb(fmt: dict) -> float | None:
    size = fmt.get("filesize") or fmt.get("filesize_approx")
    return round(float(size) / (1024 * 1024), 2) if size else None


@app.get("/health")
def health():
    return {
        "ok": True,
        "mode": "direct-links-only",
        "cookies_configured": bool(COOKIES_FILE and Path(COOKIES_FILE).is_file()),
    }


@app.post("/api/info")
def get_video_info(payload: InfoRequest):
    info = None
    last_exc: Exception | None = None
    for use_fallback in (False, True):
        try:
            with yt_dlp.YoutubeDL(base_ydl_opts(use_fallback_clients=use_fallback)) as ydl:
                candidate = ydl.extract_info(str(payload.url), download=False)
            fmts = (candidate or {}).get("formats") or []
            has_video = any(f.get("vcodec") not in (None, "none") and f.get("height") for f in fmts)
            if has_video:
                info = candidate
                break
            if not info:
                info = candidate
        except Exception as exc:
            last_exc = exc

    if not info:
        raise HTTPException(status_code=400, detail=f"Could not fetch video info: {last_exc}")

    formats = info.get("formats") or []

    # Direct muxed (video + audio together) and video-only streams
    by_height: dict[int, dict] = {}
    for f in formats:
        h = f.get("height")
        if not h or f.get("vcodec") in (None, "none") or not f.get("url"):
            continue
        h = int(h)
        if h not in [2160, 1440, 1080, 720, 480, 360, 240, 144]:
            continue
        has_audio = f.get("acodec") not in (None, "none")
        score = (1 if has_audio else 0, 1 if f.get("ext") == "mp4" else 0, float(f.get("tbr") or 0))
        existing = by_height.get(h)
        if not existing or score > existing["_score"]:
            by_height[h] = {**f, "_score": score, "_has_audio": has_audio}

    video_formats = []
    for h in sorted(by_height.keys(), reverse=True):
        f = by_height[h]
        video_formats.append(
            {
                "height": h,
                "label": quality_tag(h),
                "ext": (f.get("ext") or "mp4").upper(),
                "size_mb": size_mb(f),
                "has_audio": bool(f["_has_audio"]),
                "direct_url": f["url"],
            }
        )

    audio_only = [
        f for f in formats
        if f.get("acodec") not in (None, "none")
        and f.get("vcodec") in (None, "none")
        and f.get("url")
    ]
    audio_only.sort(key=lambda f: float(f.get("abr") or 0), reverse=True)

    audio_formats = []
    seen_abr = set()
    for f in audio_only:
        abr = int(round(float(f.get("abr") or 0)))
        if abr in seen_abr or abr <= 0:
            continue
        seen_abr.add(abr)
        audio_formats.append(
            {
                "id": f.get("format_id"),
                "label": f"{abr} kbps",
                "ext": (f.get("ext") or "m4a").upper(),
                "size_mb": size_mb(f),
                "direct_url": f["url"],
            }
        )
        if len(audio_formats) >= 6:
            break

    raw_subs = info.get("subtitles") or {}
    subtitles = []
    for lang, items in list(raw_subs.items())[:12]:
        first = items[0] if items else {}
        subtitles.append(
            {
                "lang": lang,
                "name": first.get("name") or lang,
                "direct_url": first.get("url") or "",
            }
        )

    return {
        "id": info.get("id"),
        "title": info.get("title") or "Untitled Video",
        "channel": info.get("uploader") or info.get("channel") or "YouTube",
        "description": (info.get("description") or "")[:220],
        "duration": info.get("duration") or 0,
        "view_count": info.get("view_count"),
        "like_count": info.get("like_count"),
        "thumbnail": info.get("thumbnail"),
        "video_formats": video_formats,
        "audio_formats": audio_formats,
        "subtitles": subtitles,
    }
