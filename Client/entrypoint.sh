#!/bin/bash
set -e

# Generate runtime JS with environment variables
cat <<EOF > /usr/share/nginx/html/runtime-config.js
window.RUNTIME_CONFIG = {
  BACKEND_URL: "${VITE_BACKEND_URL}"
};
EOF

# Inject script tag into index.html if not already present
INDEX_FILE="/usr/share/nginx/html/index.html"
SCRIPT_TAG='<script src="/runtime-config.js"></script>'

if ! grep -q "$SCRIPT_TAG" "$INDEX_FILE"; then
  sed -i "s|</body>|$SCRIPT_TAG\n</body>|g" "$INDEX_FILE"
fi

# Start Nginx
exec "$@"
