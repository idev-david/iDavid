#!/usr/bin/env bash
set -Eeuo pipefail

DOMAIN="${1:-yt-api.idavid.dev}"
APP_DIR="/opt/idavid-yt-api"

if [[ ${EUID:-$(id -u)} -ne 0 ]]; then
  echo "Run as root: sudo bash install-vps.sh ${DOMAIN}"
  exit 1
fi

echo "==> Installing system packages (ffmpeg, python3-venv, nginx, certbot)..."
export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get install -y ffmpeg python3-venv nginx certbot python3-certbot-nginx

echo "==> Setting up Python venv in ${APP_DIR}..."
mkdir -p "${APP_DIR}"
cd "${APP_DIR}"
python3 -m venv .venv
"${APP_DIR}/.venv/bin/pip" install --upgrade pip
"${APP_DIR}/.venv/bin/pip" install -r "${APP_DIR}/requirements.txt"

echo "==> Creating systemd service idavid-yt-api..."
cat > /etc/systemd/system/idavid-yt-api.service <<EOF
[Unit]
Description=iDavid YouTube Downloader API
After=network.target

[Service]
WorkingDirectory=${APP_DIR}
ExecStart=${APP_DIR}/.venv/bin/uvicorn main:app --host 127.0.0.1 --port 8010
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable --now idavid-yt-api

echo "==> Configuring Nginx for ${DOMAIN}..."
cat > /etc/nginx/sites-available/yt-api <<EOF
server {
    listen 80;
    server_name ${DOMAIN};

    location / {
        proxy_pass http://127.0.0.1:8010;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_read_timeout 300s;
    }
}
EOF

ln -sf /etc/nginx/sites-available/yt-api /etc/nginx/sites-enabled/yt-api
nginx -t
systemctl reload nginx

echo "==> Requesting SSL certificate with Certbot for ${DOMAIN}..."
certbot --nginx -d "${DOMAIN}" --non-interactive --agree-tos --register-unsafely-without-email || {
  echo "Certbot could not auto-issue (ensure DNS A-record for ${DOMAIN} points to this VPS IP, then run: sudo certbot --nginx -d ${DOMAIN})"
}

echo "==> Done! Health check:"
curl -s http://127.0.0.1:8010/health || true
echo
