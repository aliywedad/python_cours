#!/bin/sh
# Serves the course on http://localhost:8000 (Ctrl+C to stop).
# "no-cache" makes browsers check for new versions, so your edits appear on the next reload.
cd "$(dirname "$0")"
echo "Course running at http://localhost:8000  (teacher mode: http://localhost:8000/?prof)"
python3 - <<'EOF'
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

ThreadingHTTPServer(("127.0.0.1", 8000), Handler).serve_forever()
EOF
