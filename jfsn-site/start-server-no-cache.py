#!/usr/bin/env python3
"""
🚀 JFSN Website Server with No-Cache Headers
This server prevents hard refresh issues by sending proper cache headers
"""

import http.server
import socketserver
import os
from datetime import datetime

class NoCacheHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Add cache-busting headers
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        self.send_header('Last-Modified', datetime.utcnow().strftime('%a, %d %b %Y %H:%M:%S GMT'))
        
        super().end_headers()
    
    def log_message(self, format, *args):
        # Custom logging with timestamp
        timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        print(f"[{timestamp}] {format % args}")

def main():
    PORT = 3000
    DIRECTORY = os.path.dirname(os.path.abspath(__file__))
    
    print(f"🚀 Starting JFSN Website Server...")
    print(f"📁 Directory: {DIRECTORY}")
    print(f"🌐 Port: {PORT}")
    print(f"🔗 URL: http://127.0.0.1:{PORT}")
    print(f"✨ No-cache headers enabled - no more hard refreshes!")
    print(f"📅 Started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print("-" * 60)
    
    # Change to the correct directory
    os.chdir(DIRECTORY)
    
    # Create server
    with socketserver.TCPServer(("127.0.0.1", PORT), NoCacheHTTPRequestHandler) as httpd:
        print(f"✅ Server running on http://127.0.0.1:{PORT}")
        print("🔄 Press Ctrl+C to stop the server")
        print("-" * 60)
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Server stopped by user")
            print(f"📅 Stopped at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")

if __name__ == "__main__":
    main()
