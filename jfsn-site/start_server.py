#!/usr/bin/env python3
import http.server
import socketserver
import os

# Force the working directory to be where this script is located
script_dir = os.path.dirname(os.path.abspath(__file__))
os.chdir(script_dir)

print(f"🚀 Starting server from: {os.getcwd()}")
print(f"📁 HTML files found:")
for file in os.listdir('.'):
    if file.endswith('.html'):
        print(f"   - {file}")

PORT = 3000

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

Handler = MyHTTPRequestHandler

try:
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"✅ Server started successfully!")
        print(f"🌐 URL: http://localhost:{PORT}")
        print(f"📂 Serving from: {os.getcwd()}")
        print(f"🛑 Press Ctrl+C to stop")
        httpd.serve_forever()
except KeyboardInterrupt:
    print(f"\n🛑 Server stopped by user")
except Exception as e:
    print(f"❌ Error starting server: {e}")
