import json
import os
import subprocess
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, HttpUrl

app = FastAPI(title="iDavid YouTube Metadata API (Zero VPS Load)", version="3.1.0")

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


def extract_info_via_cli(url: str) -> dict:
    yt_dlp_bin = str(Path(__file__).resolve().parent / ".venv" / "bin" / "yt-dlp")
    if not Path(yt_dlp_bin).is_file():
        yt_dlp_bin = "yt-dlp"

    cmd = [
        yt_dlp_bin,
        "--dump-single-json",
        "--no-warnings",
        "--no-playlist",
        "--remote-components",
        "ejs:github",
    ]
    if Path("/usr/local/bin/deno").is_file():
        cmd.extend(["--js-runtimes", "deno:/usr/local/bin/deno"])
    if COOKIES_FILE and Path(COOKIES_FILE).is_file():
        cmd.extend(["--cookies", COOKIES_FILE])
    if PROXY_URL:
        cmd.extend(["--proxy", PROXY_URL])
    cmd.append(url)

    env = os.environ.copy()
    env["HOME"] = "/root"
    env["XDG_CACHE_HOME"] = "/tmp/yt-dlp-cache"
    env["PATH"] = f"/usr/local/bin:{env.get('PATH', '/usr/bin:/bin')}"

    proc = subprocess.run(cmd, capture_output=True, text=True, env=env, timeout=30)
    if proc.returncode != 0 or not proc.stdout.strip():
        err = (proc.stderr or proc.stdout or "yt-dlp failed").strip()
        raise RuntimeError(err)
    return json.loads(proc.stdout)


@app.post("/api/info")
def get_video_info(payload: InfoRequest):
    try:
        info = extract_info_via_cli(str(payload.url))
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Could not fetch video info: {exc}") from exc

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
