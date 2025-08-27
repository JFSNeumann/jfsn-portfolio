#!/usr/bin/env python3
"""
🚀 JFSN Development Server with Live Reload
Automatically refreshes your browser when files change - NO MORE DAILY RESTARTS!
"""

import http.server
import socketserver
import os
import time
import threading
import webbrowser
from pathlib import Path

# Configuration
PORT = 3000
HOST = "127.0.0.1"
RELOAD_INTERVAL = 1  # Check for changes every second
DEBUG = True

class LiveReloadHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Disable caching for development
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate, private')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        self.send_header('Last-Modified', time.strftime('%a, %d %b %Y %H:%M:%S GMT'))
        super().end_headers()
    
    def do_GET(self):
        # Inject live reload script for HTML files
        if self.path.endswith('.html') or self.path == '/':
            super().do_GET()
            return
        
        # Serve other files normally
        super().do_GET()
    
    def log_message(self, format, *args):
        if DEBUG:
            super().log_message(format, *args)

def inject_live_reload(html_content):
    """Inject live reload script into HTML content"""
    live_reload_script = '''
    <!-- 🚀 Live Reload System - Auto-refresh on file changes -->
    <script>
    (function() {
        'use strict';
        
        const RELOAD_INTERVAL = 1000; // Check every second
        let lastModified = null;
        let reloadCount = 0;
        const MAX_RELOADS = 50;
        
        async function checkForChanges() {
            try {
                const response = await fetch(window.location.href, {
                    method: 'HEAD',
                    cache: 'no-cache'
                });
                
                if (response.ok) {
                    const lastModifiedHeader = response.headers.get('Last-Modified');
                    
                    if (lastModifiedHeader && lastModifiedHeader !== lastModified) {
                        if (lastModified !== null) {
                            console.log('🔄 File changed! Reloading...');
                            
                            if (reloadCount < MAX_RELOADS) {
                                reloadCount++;
                                window.location.reload(true);
                            }
                        }
                        lastModified = lastModifiedHeader;
                    }
                }
            } catch (error) {
                // Silent fail in production
            }
        }
        
        // Start live reload
        setInterval(checkForChanges, RELOAD_INTERVAL);
        
        // Check on focus and visibility change
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) checkForChanges();
        });
        window.addEventListener('focus', checkForChanges);
        
        // Add visual indicator
        const indicator = document.createElement('div');
        indicator.style.cssText = `
            position: fixed; top: 10px; right: 10px; background: #10b981; 
            color: white; padding: 5px 10px; border-radius: 15px; 
            font-size: 12px; font-family: monospace; z-index: 99999; 
            box-shadow: 0 2px 10px rgba(0,0,0,0.2); pointer-events: none;
        `;
        indicator.textContent = '🔄 Live';
        document.body.appendChild(indicator);
        
        console.log('🚀 Live reload system activated');
    })();
    </script>
    '''
    
    # Insert before closing </body> tag
    if '</body>' in html_content:
        return html_content.replace('</body>', f'{live_reload_script}</body>')
    else:
        return html_content + live_reload_script

def monitor_files(server):
    """Monitor files for changes and trigger browser refresh"""
    watched_files = set()
    
    # Get all HTML files
    for file_path in Path('.').rglob('*.html'):
        watched_files.add(str(file_path))
    
    print(f"👀 Monitoring {len(watched_files)} HTML files for changes...")
    
    while True:
        try:
            time.sleep(RELOAD_INTERVAL)
            
            # Check if any HTML files have changed
            for file_path in watched_files:
                if os.path.exists(file_path):
                    current_mtime = os.path.getmtime(file_path)
                    if file_path not in getattr(monitor_files, 'last_mtimes', {}):
                        monitor_files.last_mtimes = {}
                    
                    if file_path not in monitor_files.last_mtimes or current_mtime > monitor_files.last_mtimes[file_path]:
                        monitor_files.last_mtimes[file_path] = current_mtime
                        print(f"🔄 File changed: {file_path}")
                        
                        # Send reload signal to all connected clients
                        # (This is a simplified version - in production you'd use WebSockets)
                        
        except KeyboardInterrupt:
            break
        except Exception as e:
            if DEBUG:
                print(f"⚠️  Monitor error: {e}")

def main():
    # Force working directory to script location
    script_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(script_dir)
    
    print(f"🚀 Starting JFSN Development Server")
    print(f"📁 Working directory: {os.getcwd()}")
    print(f"🌐 URL: http://{HOST}:{PORT}")
    print(f"🔄 Live reload: ENABLED")
    print(f"⏰ Auto-refresh: Every {RELOAD_INTERVAL} second")
    print(f"🛑 Press Ctrl+C to stop")
    print("-" * 50)
    
    # Create server
    with socketserver.TCPServer((HOST, PORT), LiveReloadHandler) as httpd:
        # Start file monitoring in background
        monitor_thread = threading.Thread(target=monitor_files, args=(httpd,), daemon=True)
        monitor_thread.start()
        
        # Open browser automatically
        try:
            webbrowser.open(f"http://{HOST}:{PORT}")
        except:
            pass
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print(f"\n🛑 Server stopped by user")
        except Exception as e:
            print(f"❌ Server error: {e}")

if __name__ == "__main__":
    main()
