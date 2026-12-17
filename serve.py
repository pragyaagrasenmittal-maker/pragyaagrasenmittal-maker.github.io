"""Run the portfolio at http://localhost:8000  (Ctrl+C to stop)."""
import functools
import http.server
import pathlib

PORT = 8000
handler = functools.partial(http.server.SimpleHTTPRequestHandler,
                            directory=str(pathlib.Path(__file__).resolve().parent))

with http.server.ThreadingHTTPServer(("127.0.0.1", PORT), handler) as server:
    print(f"Portfolio running at http://localhost:{PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
