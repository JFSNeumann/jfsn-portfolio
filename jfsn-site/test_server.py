#!/usr/bin/env python3
import http.server
import socketserver
import os

# Change to the directory where this script is located
os.chdir(os.path.dirname(os.path.abspath(__file__)))

print(f"Current working directory: {os.getcwd()}")
print(f"Files in current directory:")
for file in os.listdir('.'):
    if file.endswith('.html'):
        print(f"  - {file}")

PORT = 3000

Handler = http.server.SimpleHTTPRequestHandler
Handler.extensions_map.update({
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.html': 'text/html',
})

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Server started at http://localhost:{PORT}")
    print(f"Serving files from: {os.getcwd()}")
    httpd.serve_forever()
