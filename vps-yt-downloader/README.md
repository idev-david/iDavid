# iDavid YouTube Downloader — Contabo VPS Setup (`yt-dlp` + `ffmpeg` + `FastAPI`)

> **Note:** Your Contabo VPS runs **Coolify** on port `8000` and **Nginx + Certbot** on ports `80/443`, so this service uses port **`8010`** to avoid any port conflict.

---

## Option A — Deploy via Coolify UI (Easiest)
1. Push `vps-yt-downloader/` to a GitHub repo (or this repo with Base Directory `/vps-yt-downloader`).
2. In your Coolify dashboard, click **+ New Resource → Application → Dockerfile**.
3. Set Port to **`8010`** and Domain to **`https://yt-api.idavid.dev`** (with DNS A-record pointing to your Contabo VPS IP).
4. Click **Deploy**.

---

## Option B — Run Directly on Contabo VPS with Python + systemd + Nginx (No Docker)

1. Copy `vps-yt-downloader/` to `/opt/idavid-yt-api` on your VPS, then SSH in and install dependencies:
```bash
sudo apt update && sudo apt install -y ffmpeg python3-venv
cd /opt/idavid-yt-api
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
```

2. Create a `systemd` service at `/etc/systemd/system/idavid-yt-api.service`:
```ini
[Unit]
Description=iDavid YouTube Downloader API
After=network.target

[Service]
WorkingDirectory=/opt/idavid-yt-api
ExecStart=/opt/idavid-yt-api/.venv/bin/uvicorn main:app --host 127.0.0.1 --port 8010
Restart=always

[Install]
WantedBy=multi-user.target
```
Enable and start it:
```bash
sudo systemctl daemon-reload
sudo systemctl enable --now idavid-yt-api
```

3. Expose it over HTTPS via your host Nginx (`/etc/nginx/sites-available/yt-api`):
```nginx
server {
    listen 80;
    server_name yt-api.idavid.dev;

    location / {
        proxy_pass http://127.0.0.1:8010;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_read_timeout 300s;
    }
}
```
Enable and issue SSL:
```bash
sudo ln -s /etc/nginx/sites-available/yt-api /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d yt-api.idavid.dev
```

---

## Connect to `idavid.dev/youtube`
- Set `VITE_YT_API_URL=https://yt-api.idavid.dev` in Vercel Environment Variables (or click **CONFIGURE VPS** in `/youtube` and paste `https://yt-api.idavid.dev`).
