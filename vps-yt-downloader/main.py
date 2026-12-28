import json
import os
import re
import shutil
import subprocess
import tempfile
import threading
import time
import urllib.request
import uuid
from pathlib import Path
from typing import Literal

from fastapi import BackgroundTasks, FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel, HttpUrl

app = FastAPI(title="iDavid YouTube Downloader API", version="4.1.0")

allowed_origins = os.getenv("ALLOWED_ORIGINS", "*").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in allowed_origins if o.strip()],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

COOKIES_FILE = os.getenv("YT_COOKIES_FILE", "").strip()
COOKIES_DIR = os.getenv("YT_COOKIES_DIR", str(Path(__file__).resolve().parent / "cookies")).strip()
PROXY_URL = os.getenv("YT_PROXY_URL", "").strip()
ADMIN_TOKEN = os.getenv("YT_ADMIN_TOKEN", "").strip()
COOKIE_COOLDOWN_SEC = float(os.getenv("YT_COOKIE_COOLDOWN_SEC", "21600"))
JOBS_ROOT = Path(tempfile.gettempdir()) / "idavid-yt-jobs"
JOBS_ROOT.mkdir(parents=True, exist_ok=True)

JOBS: dict[str, dict] = {}
JOBS_LOCK = threading.Lock()
COOKIES_LOCK = threading.Lock()
REJECTED_COOKIES: dict[str, tuple[float, float]] = {}
ACTIVE_COOKIE_INDEX = 0
INFO_CACHE: dict[str, tuple[float, dict]] = {}
INFO_CACHE_TTL = 900.0


class InfoRequest(BaseModel):
    url: HttpUrl


class PrepareRequest(BaseModel):
    url: HttpUrl
    format_type: Literal["mp4", "mp3", "m4a"] = "mp4"
    quality: int = 720


class CookieUploadRequest(BaseModel):
    filename: str
    content: str


def sanitize_filename(name: str) -> str:
    cleaned = re.sub(r'[\\/:*?"<>|]+', "", name).strip()
    return cleaned[:90] or "youtube-video"


def yt_env() -> dict:
    env = os.environ.copy()
    env["HOME"] = "/root"
    env["XDG_CACHE_HOME"] = "/tmp/yt-dlp-cache"
    env["PATH"] = f"/usr/local/bin:{env.get('PATH', '/usr/bin:/bin')}"
    return env


def list_cookie_files() -> list[Path]:
    """Return all configured .txt cookie files from YT_COOKIES_DIR and YT_COOKIES_FILE."""
    files: list[Path] = []
    seen: set[Path] = set()
    if COOKIES_DIR:
        d = Path(COOKIES_DIR)
        if d.is_dir():
            for p in sorted(d.glob("*.txt")):
                if p.is_file():
                    rp = p.resolve()
                    if rp not in seen:
                        seen.add(rp)
                        files.append(p)
    if COOKIES_FILE:
        p = Path(COOKIES_FILE)
        if p.is_file():
            rp = p.resolve()
            if rp not in seen:
                seen.add(rp)
                files.append(p)
    return files


def _prune_rejected_cookies(files: list[Path]) -> list[Path]:
    """Clear expired cooldowns or replaced files and return currently healthy cookie files."""
    now = time.time()
    healthy: list[Path] = []
    for p in files:
        key = str(p.resolve())
        rec = REJECTED_COOKIES.get(key)
        if rec is None:
            healthy.append(p)
            continue
        rejected_at, recorded_mtime = rec
        try:
            current_mtime = p.stat().st_mtime
        except OSError:
            continue
        if current_mtime != recorded_mtime or (now - rejected_at) >= COOKIE_COOLDOWN_SEC:
            REJECTED_COOKIES.pop(key, None)
            healthy.append(p)
    return healthy


def get_cookie_candidates() -> list[Path]:
    """Return healthy cookie files ordered from the active index; falls back to oldest rejected if all failed."""
    with COOKIES_LOCK:
        files = list_cookie_files()
        if not files:
            return []
        healthy = _prune_rejected_cookies(files)
        if healthy:
            start = ACTIVE_COOKIE_INDEX % len(healthy)
            return healthy[start:] + healthy[:start]
        # All cookies are in cooldown: try the oldest-rejected one as a last resort
        oldest = min(
            files,
            key=lambda p: REJECTED_COOKIES.get(str(p.resolve()), (0.0, 0.0))[0],
        )
        return [oldest]


def mark_cookie_rejected(cookie_path: Path | None) -> None:
    """Mark a cookie file as rejected and advance the active index to the next healthy cookie."""
    global ACTIVE_COOKIE_INDEX
    if cookie_path is None:
        return
    with COOKIES_LOCK:
        key = str(cookie_path.resolve())
        try:
            mtime = cookie_path.stat().st_mtime
        except OSError:
            mtime = 0.0
        REJECTED_COOKIES[key] = (time.time(), mtime)
        ACTIVE_COOKIE_INDEX += 1


def get_cookie_pool_status() -> dict:
    with COOKIES_LOCK:
        files = list_cookie_files()
        healthy = _prune_rejected_cookies(files)
        active = healthy[ACTIVE_COOKIE_INDEX % len(healthy)].name if healthy else None
        return {
            "total": len(files),
            "healthy": len(healthy),
            "rejected": len(files) - len(healthy),
            "active": active,
            "files": [
                {
                    "name": p.name,
                    "healthy": p in healthy,
                }
                for p in files
            ],
        }


def is_cookie_rejection_error(text: str) -> bool:
    low = text.lower()
    return (
        "sign in to confirm you" in low
        or "confirm you're not a bot" in low
        or "confirm you\u2019re not a bot" in low
        or "use --cookies" in low
        or "cookies are no longer valid" in low
    )


def yt_base_cmd(cookie_path: Path | None = None) -> list[str]:
    yt_dlp_bin = str(Path(__file__).resolve().parent / ".venv" / "bin" / "yt-dlp")
    if not Path(yt_dlp_bin).is_file():
        yt_dlp_bin = "yt-dlp"
    cmd = [
        yt_dlp_bin,
        "--no-warnings",
        "--no-playlist",
        "--remote-components",
        "ejs:github",
    ]
    if Path("/usr/local/bin/deno").is_file():
        cmd.extend(["--js-runtimes", "deno:/usr/local/bin/deno"])
    if cookie_path and cookie_path.is_file():
        cmd.extend(["--cookies", str(cookie_path)])
    if PROXY_URL:
        cmd.extend(["--proxy", PROXY_URL])
    return cmd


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


def size_mb(fmt: dict, extra_bytes: int = 0) -> float | None:
    size = fmt.get("filesize") or fmt.get("filesize_approx")
    if not size:
        return None
    return round((float(size) + extra_bytes) / (1024 * 1024), 2)


@app.get("/health")
def health():
    pool = get_cookie_pool_status()
    return {
        "ok": True,
        "ffmpeg": shutil.which("ffmpeg") is not None,
        "deno": Path("/usr/local/bin/deno").is_file(),
        "proxy_configured": bool(PROXY_URL),
        "cookies_configured": pool["total"] > 0,
        "cookies_total": pool["total"],
        "cookies_healthy": pool["healthy"],
        "active_cookie": pool["active"],
    }


def _require_admin(authorization: str | None, x_admin_token: str | None) -> None:
    if not ADMIN_TOKEN:
        raise HTTPException(status_code=503, detail="YT_ADMIN_TOKEN is not configured on the server")
    token = (x_admin_token or "").strip()
    if not token and authorization and authorization.lower().startswith("bearer "):
        token = authorization[7:].strip()
    if token != ADMIN_TOKEN:
        raise HTTPException(status_code=401, detail="Invalid admin token")


@app.post("/api/admin/cookies")
def upload_cookie_file(
    payload: CookieUploadRequest,
    authorization: str | None = Header(default=None),
    x_admin_token: str | None = Header(default=None),
):
    _require_admin(authorization, x_admin_token)
    safe_name = Path(payload.filename).name
    if not safe_name.endswith(".txt") or not re.fullmatch(r"[A-Za-z0-9._-]+", safe_name):
        raise HTTPException(status_code=400, detail="Filename must be a valid .txt name (e.g. cookies1.txt)")
    target_dir = Path(COOKIES_DIR or str(Path(__file__).resolve().parent / "cookies"))
    target_dir.mkdir(parents=True, exist_ok=True)
    target = target_dir / safe_name
    target.write_text(payload.content, encoding="utf-8")
    with COOKIES_LOCK:
        REJECTED_COOKIES.pop(str(target.resolve()), None)
    return {"ok": True, "saved": safe_name, "pool": get_cookie_pool_status()}


@app.post("/api/admin/cookies/reset")
def reset_cookie_pool(
    authorization: str | None = Header(default=None),
    x_admin_token: str | None = Header(default=None),
):
    _require_admin(authorization, x_admin_token)
    with COOKIES_LOCK:
        REJECTED_COOKIES.clear()
    return {"ok": True, "pool": get_cookie_pool_status()}


def extract_video_id(url: str) -> str | None:
    m = re.search(r"(?:v=|youtu\.be/|shorts/|embed/)([A-Za-z0-9_-]{11})", url)
    return m.group(1) if m else None


def fast_fetch_youtube_metadata(url: str) -> dict | None:
    vid = extract_video_id(url)
    if not vid:
        return None

    req = urllib.request.Request(
        f"https://www.youtube.com/watch?v={vid}&hl=en",
        headers={
            "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            "Accept-Language": "en-US,en;q=0.9",
        },
    )
    with urllib.request.urlopen(req, timeout=6) as resp:
        html = resp.read().decode("utf-8", errors="ignore")

    player_match = re.search(r"ytInitialPlayerResponse\s*=\s*(\{.+?\});\s*(?:var|const|let|</script>)", html, re.S)
    if not player_match:
        return None

    player = json.loads(player_match.group(1))
    vd = player.get("videoDetails") or {}
    if not vd.get("title"):
        return None

    # Optional like count from ytInitialData
    like_count = None
    like_match = re.search(r'"label":"([\d,\.]+)\s+likes"', html)
    if like_match:
        try:
            like_count = int(like_match.group(1).replace(",", ""))
        except ValueError:
            like_count = None

    duration = int(vd.get("lengthSeconds") or 0)
    views = int(vd.get("viewCount")) if str(vd.get("viewCount") or "").isdigit() else None
    thumbs = (vd.get("thumbnail") or {}).get("thumbnails") or []
    thumb_url = thumbs[-1].get("url") if thumbs else f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg"

    captions = ((player.get("captions") or {}).get("playerCaptionsTracklistRenderer") or {}).get("captionTracks") or []
    subtitles = [
        {
            "lang": c.get("languageCode") or "en",
            "name": ((c.get("name") or {}).get("simpleText")) or c.get("languageCode") or "Subtitles",
            "direct_url": c.get("baseUrl") or "",
        }
        for c in captions[:12]
    ]

    video_formats = [
        {"height": 1080, "label": "FHD", "ext": "MP4", "size_mb": None, "needs_processing": True},
        {"height": 720, "label": "HD", "ext": "MP4", "size_mb": None, "needs_processing": True},
        {"height": 480, "label": "SD", "ext": "MP4", "size_mb": None, "needs_processing": True},
        {"height": 360, "label": "SD", "ext": "MP4", "size_mb": None, "needs_processing": True},
        {"height": 240, "label": "SD", "ext": "MP4", "size_mb": None, "needs_processing": True},
        {"height": 144, "label": "SD", "ext": "MP4", "size_mb": None, "needs_processing": True},
    ]

    audio_formats = [
        {
            "id": "mp3-192",
            "format_type": "mp3",
            "label": "MP3 · 192 kbps",
            "ext": "MP3",
            "size_mb": round((duration * 192 * 1000 / 8) / (1024 * 1024), 2) if duration else None,
        },
        {
            "id": "m4a-best",
            "format_type": "m4a",
            "label": "M4A · 128 kbps AAC",
            "ext": "M4A",
            "size_mb": round((duration * 128 * 1000 / 8) / (1024 * 1024), 2) if duration else None,
        },
        {
            "id": "mp3-320",
            "format_type": "mp3",
            "label": "MP3 · 320 kbps HQ",
            "ext": "MP3",
            "size_mb": round((duration * 320 * 1000 / 8) / (1024 * 1024), 2) if duration else None,
        },
    ]

    return {
        "id": vd.get("videoId") or vid,
        "title": vd.get("title"),
        "channel": vd.get("author") or "YouTube",
        "description": (vd.get("shortDescription") or "")[:220],
        "duration": duration,
        "view_count": views,
        "like_count": like_count,
        "thumbnail": thumb_url,
        "video_formats": video_formats,
        "audio_formats": audio_formats,
        "subtitles": subtitles,
    }


@app.post("/api/info")
def get_video_info(payload: InfoRequest):
    url_str = str(payload.url)
    now = time.time()
    with JOBS_LOCK:
        cached = INFO_CACHE.get(url_str)
        if cached and now - cached[0] < INFO_CACHE_TTL:
            return cached[1]

    # Fast path (~250ms): direct HTML metadata without yt-dlp/Deno cold start
    try:
        fast = fast_fetch_youtube_metadata(url_str)
        if fast:
            with JOBS_LOCK:
                INFO_CACHE[url_str] = (time.time(), fast)
            return fast
    except Exception:
        pass

    candidates: list[Path | None] = list(get_cookie_candidates()) or [None]
    proc = None
    err = "yt-dlp failed"
    for idx, cookie_path in enumerate(candidates):
        cmd = [*yt_base_cmd(cookie_path), "--dump-single-json", url_str]
        proc = subprocess.run(cmd, capture_output=True, text=True, env=yt_env(), timeout=35)
        if proc.returncode == 0 and proc.stdout.strip():
            break
        err = (proc.stderr or proc.stdout or "yt-dlp failed").strip()
        if cookie_path is not None and is_cookie_rejection_error(err) and idx < len(candidates) - 1:
            mark_cookie_rejected(cookie_path)
            continue
        raise HTTPException(status_code=400, detail=f"Could not fetch video info: {err}")
    if proc is None or proc.returncode != 0 or not proc.stdout.strip():
        raise HTTPException(status_code=400, detail=f"Could not fetch video info: {err}")

    info = json.loads(proc.stdout)
    formats = info.get("formats") or []

    audio_only = [
        f for f in formats
        if f.get("acodec") not in (None, "none")
        and f.get("vcodec") in (None, "none")
        and f.get("url")
    ]
    audio_only.sort(key=lambda f: (1 if f.get("ext") == "m4a" else 0, float(f.get("abr") or 0)), reverse=True)
    best_audio_bytes = int((audio_only[0].get("filesize") or audio_only[0].get("filesize_approx") or 0)) if audio_only else 0

    by_height: dict[int, dict] = {}
    for f in formats:
        h = f.get("height")
        if not h or f.get("vcodec") in (None, "none") or not f.get("url"):
            continue
        h = int(h)
        if h not in [2160, 1440, 1080, 720, 480, 360, 240, 144]:
            continue
        has_audio = f.get("acodec") not in (None, "none")
        score = (1 if f.get("ext") == "mp4" else 0, 1 if has_audio else 0, float(f.get("tbr") or 0))
        existing = by_height.get(h)
        if not existing or score > existing["_score"]:
            by_height[h] = {**f, "_score": score, "_has_audio": has_audio}

    video_formats = []
    for h in sorted(by_height.keys(), reverse=True):
        f = by_height[h]
        has_audio = bool(f["_has_audio"])
        video_formats.append(
            {
                "height": h,
                "label": quality_tag(h),
                "ext": "MP4",
                "size_mb": size_mb(f, 0 if has_audio else best_audio_bytes),
                "needs_processing": True,
            }
        )

    audio_formats = [
        {
            "id": "mp3-192",
            "format_type": "mp3",
            "label": "MP3 · 192 kbps",
            "ext": "MP3",
            "size_mb": round((float(info.get("duration") or 0) * 192 * 1000 / 8) / (1024 * 1024), 2)
            if info.get("duration")
            else None,
        },
        {
            "id": "m4a-best",
            "format_type": "m4a",
            "label": "M4A · 128 kbps AAC",
            "ext": "M4A",
            "size_mb": round(best_audio_bytes / (1024 * 1024), 2) if best_audio_bytes else None,
        },
        {
            "id": "mp3-320",
            "format_type": "mp3",
            "label": "MP3 · 320 kbps HQ",
            "ext": "MP3",
            "size_mb": round((float(info.get("duration") or 0) * 320 * 1000 / 8) / (1024 * 1024), 2)
            if info.get("duration")
            else None,
        },
    ]

    raw_subs = info.get("subtitles") or {}
    if not raw_subs:
        auto_caps = info.get("automatic_captions") or {}
        if "en" in auto_caps:
            raw_subs = {"en": auto_caps["en"]}
        elif auto_caps:
            first_lang = next(iter(auto_caps))
            raw_subs = {first_lang: auto_caps[first_lang]}
    subtitles = [
        {
            "lang": lang,
            "name": (items[0].get("name") if items else lang) or lang,
            "direct_url": (items[0].get("url") if items else "") or "",
        }
        for lang, items in list(raw_subs.items())[:12]
    ]

    result = {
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
    with JOBS_LOCK:
        INFO_CACHE[url_str] = (time.time(), result)
    return result


def run_prepare_job(job_id: str, url: str, format_type: str, quality: int):
    job_dir = JOBS_ROOT / job_id
    out_template = str(job_dir / "%(title).80s.%(ext)s")
    candidates: list[Path | None] = list(get_cookie_candidates()) or [None]

    try:
        for attempt_idx, cookie_path in enumerate(candidates):
            with JOBS_LOCK:
                job = JOBS.get(job_id)
                if not job or job["status"] == "cancelled":
                    shutil.rmtree(job_dir, ignore_errors=True)
                    return
                job["status"] = "preparing"
                job["progress"] = 0

            shutil.rmtree(job_dir, ignore_errors=True)
            job_dir.mkdir(parents=True, exist_ok=True)

            cmd = [*yt_base_cmd(cookie_path), "--newline", "-o", out_template]
            if format_type == "mp3":
                cmd.extend(["-f", "bestaudio/best", "-x", "--audio-format", "mp3", "--audio-quality", "192K"])
            elif format_type == "m4a":
                cmd.extend(["-f", "bestaudio[ext=m4a]/bestaudio/best", "-x", "--audio-format", "m4a"])
            else:
                cmd.extend(
                    [
                        "-f",
                        (
                            f"bv*[height<={quality}][vcodec^=avc1]+ba[acodec^=mp4a]/"
                            f"bv*[height<={quality}][ext=mp4][vcodec!^=av01][vcodec!^=vp9]+ba[ext=m4a]/"
                            f"bv*[height<={quality}]+ba/b[height<={quality}]/bv*+ba/b"
                        ),
                        "--merge-output-format",
                        "mp4",
                        "--postprocessor-args",
                        "Merger:-movflags +faststart",
                    ]
                )
            cmd.append(url)

            proc = subprocess.Popen(
                cmd,
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                text=True,
                env=yt_env(),
            )
            with JOBS_LOCK:
                if job_id in JOBS:
                    JOBS[job_id]["proc"] = proc

            stream_idx = 0
            last_lines: list[str] = []

            assert proc.stdout is not None
            for raw_line in proc.stdout:
                line = raw_line.strip()
                if not line:
                    continue
                last_lines.append(line)
                if len(last_lines) > 12:
                    last_lines.pop(0)

                with JOBS_LOCK:
                    job = JOBS.get(job_id)
                    if not job or job["status"] == "cancelled":
                        break

                    if "[download] Destination:" in line:
                        stream_idx += 1
                        if format_type == "mp4":
                            job["status"] = "video" if stream_idx == 1 else "audio"
                        else:
                            job["status"] = "audio"
                    elif "[Merger]" in line or "[ExtractAudio]" in line or "Merging formats" in line:
                        job["status"] = "merge"
                        job["progress"] = max(job["progress"], 92)
                    else:
                        m = re.search(r"\[download\]\s+(\d+(?:\.\d+)?)%", line)
                        if m:
                            pct = float(m.group(1))
                            if format_type == "mp4":
                                if stream_idx <= 1:
                                    job["status"] = "video"
                                    job["progress"] = max(job["progress"], int(pct * 0.65))
                                else:
                                    job["status"] = "audio"
                                    job["progress"] = max(job["progress"], 65 + int(pct * 0.25))
                            else:
                                job["status"] = "audio"
                                job["progress"] = max(job["progress"], int(pct * 0.85))

            rc = proc.wait()
            with JOBS_LOCK:
                job = JOBS.get(job_id)
                if not job or job["status"] == "cancelled":
                    shutil.rmtree(job_dir, ignore_errors=True)
                    return

            if rc != 0:
                err_text = " | ".join(last_lines[-3:]) or "Processing failed"
                if (
                    cookie_path is not None
                    and is_cookie_rejection_error(err_text)
                    and attempt_idx < len(candidates) - 1
                ):
                    mark_cookie_rejected(cookie_path)
                    continue
                if cookie_path is not None and is_cookie_rejection_error(err_text):
                    mark_cookie_rejected(cookie_path)
                with JOBS_LOCK:
                    if job_id in JOBS:
                        JOBS[job_id]["status"] = "error"
                        JOBS[job_id]["error"] = err_text
                shutil.rmtree(job_dir, ignore_errors=True)
                return

            files = [p for p in job_dir.iterdir() if p.is_file()]
            if not files:
                with JOBS_LOCK:
                    if job_id in JOBS:
                        JOBS[job_id]["status"] = "error"
                        JOBS[job_id]["error"] = "Output file was not created"
                shutil.rmtree(job_dir, ignore_errors=True)
                return

            target = files[0]
            with JOBS_LOCK:
                if job_id in JOBS:
                    JOBS[job_id]["file_path"] = str(target)
                    JOBS[job_id]["filename"] = f"{sanitize_filename(target.stem)}{target.suffix}"
                    JOBS[job_id]["status"] = "done"
                    JOBS[job_id]["progress"] = 100
            return
    except Exception as exc:
        with JOBS_LOCK:
            if job_id in JOBS:
                JOBS[job_id]["status"] = "error"
                JOBS[job_id]["error"] = str(exc)
        shutil.rmtree(job_dir, ignore_errors=True)


@app.post("/api/prepare")
def prepare_download(payload: PrepareRequest):
    job_id = uuid.uuid4().hex
    with JOBS_LOCK:
        JOBS[job_id] = {
            "status": "preparing",
            "progress": 0,
            "file_path": None,
            "filename": None,
            "error": None,
            "proc": None,
        }

    t = threading.Thread(
        target=run_prepare_job,
        args=(job_id, str(payload.url), payload.format_type, payload.quality),
        daemon=True,
    )
    t.start()
    return {"job_id": job_id}


@app.get("/api/job/{job_id}")
def get_job_status(job_id: str):
    with JOBS_LOCK:
        job = JOBS.get(job_id)
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        return {
            "status": job["status"],
            "progress": job["progress"],
            "filename": job["filename"],
            "error": job["error"],
        }


@app.post("/api/job/{job_id}/cancel")
def cancel_job(job_id: str):
    with JOBS_LOCK:
        job = JOBS.get(job_id)
        if not job:
            return {"ok": True}
        job["status"] = "cancelled"
        proc = job.get("proc")
        if proc and proc.poll() is None:
            proc.terminate()
    shutil.rmtree(JOBS_ROOT / job_id, ignore_errors=True)
    return {"ok": True}


def cleanup_job(job_id: str):
    with JOBS_LOCK:
        JOBS.pop(job_id, None)
    shutil.rmtree(JOBS_ROOT / job_id, ignore_errors=True)


@app.get("/api/job/{job_id}/file")
def download_prepared_file(job_id: str, background_tasks: BackgroundTasks):
    with JOBS_LOCK:
        job = JOBS.get(job_id)
        if not job or job["status"] != "done" or not job["file_path"]:
            raise HTTPException(status_code=404, detail="File not ready")
        file_path = Path(job["file_path"])
        filename = job["filename"] or file_path.name

    if not file_path.is_file():
        raise HTTPException(status_code=404, detail="File missing")

    ext = file_path.suffix.lower()
    media_type = "audio/mpeg" if ext == ".mp3" else "audio/mp4" if ext == ".m4a" else "video/mp4"
    background_tasks.add_task(cleanup_job, job_id)
    return FileResponse(path=file_path, media_type=media_type, filename=filename)
