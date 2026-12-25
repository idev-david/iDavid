import os
import re
import shutil
import tempfile
import uuid
from pathlib import Path
from typing import Literal

from fastapi import BackgroundTasks, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel, HttpUrl
import yt_dlp

app = FastAPI(title="iDavid YouTube Downloader API", version="1.0.0")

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
DOWNLOAD_ROOT = Path(tempfile.gettempdir()) / "idavid-yt-downloads"
DOWNLOAD_ROOT.mkdir(parents=True, exist_ok=True)


class InfoRequest(BaseModel):
    url: HttpUrl


def sanitize_filename(name: str) -> str:
    cleaned = re.sub(r'[\\/:*?"<>|]+', "", name).strip()
    return cleaned[:90] or "youtube-video"


def base_ydl_opts() -> dict:
    opts: dict = {
        "quiet": True,
        "no_warnings": True,
        "noplaylist": True,
        "extractor_args": {
            "youtube": {
                "player_client": ["tv", "web_safari", "web"],
            }
        },
    }
    if COOKIES_FILE and Path(COOKIES_FILE).is_file():
        opts["cookiefile"] = COOKIES_FILE
    if PROXY_URL:
        opts["proxy"] = PROXY_URL
    return opts


@app.get("/health")
def health():
    return {
        "ok": True,
        "ffmpeg": shutil.which("ffmpeg") is not None,
        "cookies_configured": bool(COOKIES_FILE and Path(COOKIES_FILE).is_file()),
    }


@app.post("/api/info")
def get_video_info(payload: InfoRequest):
    opts = base_ydl_opts()
    opts["ignore_no_formats_error"] = True
    try:
        with yt_dlp.YoutubeDL(opts) as ydl:
            info = ydl.extract_info(str(payload.url), download=False)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Could not fetch video info: {exc}") from exc

    if not info:
        raise HTTPException(status_code=404, detail="Video metadata not found")

    heights = sorted(
        {
            int(f["height"])
            for f in (info.get("formats") or [])
            if f.get("vcodec") not in (None, "none") and f.get("height")
        },
        reverse=True,
    )
    preferred = [h for h in [2160, 1440, 1080, 720, 480, 360] if h in heights]
    if not preferred:
        preferred = heights[:4] or [720, 480, 360]

    return {
        "id": info.get("id"),
        "title": info.get("title") or "Untitled Video",
        "channel": info.get("uploader") or info.get("channel") or "YouTube",
        "duration": info.get("duration") or 0,
        "thumbnail": info.get("thumbnail"),
        "qualities": preferred,
    }


def cleanup_dir(path: Path):
    shutil.rmtree(path, ignore_errors=True)


@app.get("/api/download")
def download_video(
    background_tasks: BackgroundTasks,
    url: str = Query(..., min_length=10),
    format_type: Literal["mp4", "mp3"] = Query("mp4"),
    quality: int = Query(1080, ge=144, le=2160),
):
    job_dir = DOWNLOAD_ROOT / uuid.uuid4().hex
    job_dir.mkdir(parents=True, exist_ok=True)
    out_template = str(job_dir / "%(title).80s.%(ext)s")

    opts = base_ydl_opts()
    opts["outtmpl"] = out_template

    if format_type == "mp3":
        opts["format"] = "bestaudio/best"
        opts["postprocessors"] = [
            {
                "key": "FFmpegExtractAudio",
                "preferredcodec": "mp3",
                "preferredquality": "192",
            }
        ]
    else:
        opts["format"] = (
            f"bv*[height<={quality}]+ba/b[height<={quality}]/bv*+ba/b"
        )
        opts["merge_output_format"] = "mp4"

    try:
        with yt_dlp.YoutubeDL(opts) as ydl:
            info = ydl.extract_info(url, download=True)
    except Exception as exc:
        cleanup_dir(job_dir)
        raise HTTPException(status_code=400, detail=f"Download failed: {exc}") from exc

    files = [p for p in job_dir.iterdir() if p.is_file()]
    if not files:
        cleanup_dir(job_dir)
        raise HTTPException(status_code=500, detail="Output file was not produced")

    target_file = files[0]
    safe_title = sanitize_filename(info.get("title") or target_file.stem)
    ext = "mp3" if format_type == "mp3" else "mp4"
    media_type = "audio/mpeg" if format_type == "mp3" else "video/mp4"

    background_tasks.add_task(cleanup_dir, job_dir)
    return FileResponse(
        path=target_file,
        media_type=media_type,
        filename=f"{safe_title}.{ext}",
    )
