#!/usr/bin/env python3
"""
🚀 JFSN Alternative Port Server
Runs on port 3001 to avoid any conflicts with old setup
"""

import http.server
import socketserver
import os
import webbrowser

# Configuration - DIFFERENT PORT!
PORT = 3001
HOST = "127.0.0.1"

class AltPortHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Disable caching for development
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()
    
    def do_GET(self):
        # Handle root path
        if self.path == '/':
            self.path = '/index.html'
        
        # Block ALL problematic files
        if any(skip in self.path for skip in ['sw.js', 'manifest.json', 'site.webmanifest', '.ico', '.png']):
            self.send_response(404)
            self.end_headers()
            return
        
        # Serve the file normally
        super().do_GET()

def main():
    # Force working directory to script location
    script_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(script_dir)
    
    print(f"🚀 Starting JFSN Alternative Port Server")
    print(f"📁 Working directory: {os.getcwd()}")
    print(f"🌐 URL: http://{HOST}:{PORT}")
    print(f"🚫 Service Workers: COMPLETELY BLOCKED")
    print(f"🚫 All Problem Files: BLOCKED")
    print(f"🛑 Press Ctrl+C to stop")
    print("-" * 50)
    
    # Create server
    with socketserver.TCPServer((HOST, PORT), AltPortHandler) as httpd:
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
