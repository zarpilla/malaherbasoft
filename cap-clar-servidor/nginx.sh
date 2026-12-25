#!/bin/bash
# Obre https://malaherbasoft.cat/api/taula (la sala de Cap clar, ~/cap-clar, port 8791). Ús: sudo ./nginx.sh   Per desfer-ho: sudo ./nginx.sh enrere
# Només hi afegeix un bloc; si nginx -t falla, ho deixa com estava.
set -euo pipefail
SITE=${SITE:-/etc/nginx/sites-available/malaherbasoft.cat}
COPIA=$(mktemp); cp "$SITE" "$COPIA"
sed -i '/# cap-clar inici/,/# cap-clar final/d' "$SITE"
if [ "${1:-}" != enrere ]; then
  BLOC=$(mktemp); cat > "$BLOC" <<'B'
    # cap-clar inici: la sala per jugar amb algú. Sense log: no hi queden IPs.
    location = /api/taula {
        access_log off;
        proxy_pass http://127.0.0.1:8791;
        proxy_set_header X-Real-IP $remote_addr;
        client_max_body_size 1k;
    }
    # cap-clar final
B
  L=$(grep -n -m1 'location = /api/e {' "$SITE" | cut -d: -f1)
  [ -n "$L" ] || { echo "No trobo on posar-ho; no he canviat res"; cp "$COPIA" "$SITE"; exit 1; }
  sed -i "$((L-2))r $BLOC" "$SITE"
fi
if ${NGINX_T:-nginx -t}; then ${NGINX_R:-systemctl reload nginx}; echo "OK"
else echo "nginx -t ha fallat: ho deixo com estava"; cp "$COPIA" "$SITE"; exit 1; fi
