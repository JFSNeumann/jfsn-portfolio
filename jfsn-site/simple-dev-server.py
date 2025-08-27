#!/usr/bin/env python3
"""
🚀 JFSN Simple Development Server
Lightweight, crash-free development server for your website
"""

import http.server
import socketserver
import os
import webbrowser
from pathlib import Path

# Configuration
PORT = 3000
HOST = "127.0.0.1"

class SimpleDevHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Disable caching for development
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()
    
    def log_message(self, format, *args):
        # Only log important requests
        if not any(skip in args[1] for skip in ['favicon.ico', '.ico', '.png', '.jpg', '.css', '.js']):
            super().log_message(format, *args)
    
    def do_GET(self):
        # Handle root path
        if self.path == '/':
            self.path = '/index.html'
        
        # Skip ONLY service workers (they cause crashes)
        if 'sw.js' in self.path:
            self.send_response(404)
            self.end_headers()
            return
        
        # Serve the file normally
        super().do_GET()

def main():
    # Force working directory to script location
    script_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(script_dir)
    
    print(f"🚀 Starting JFSN Simple Development Server")
    print(f"📁 Working directory: {os.getcwd()}")
    print(f"🌐 URL: http://{HOST}:{PORT}")
    print(f"🚫 Service Workers: DISABLED (prevents crashes)")
    print(f"🚫 Caching: DISABLED (always fresh content)")
    print(f"🛑 Press Ctrl+C to stop")
    print("-" * 50)
    
    # Create server
    with socketserver.TCPServer((HOST, PORT), SimpleDevHandler) as httpd:
        try:
            # Open browser automatically
            try:
                webbrowser.open(f"http://{HOST}:{PORT}")
            except:
                pass
            
            httpd.serve_forever()
        except KeyboardInterrupt:
            print(f"\n🛑 Server stopped by user")
        except Exception as e:
            print(f"❌ Server error: {e}")

if __name__ == "__main__":
    main()
