#!/bin/bash

# 🚀 JFSN Development Server Starter
# No more daily restarts! This server automatically refreshes your browser

echo "🚀 Starting JFSN Development Server with Live Reload..."
echo "📁 Working directory: $(pwd)"
echo "🌐 Will open: http://127.0.0.1:3000"
echo "🔄 Live reload: ENABLED (auto-refresh every second)"
echo ""

# Check if Python 3 is available
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed or not in PATH"
    echo "Please install Python 3 and try again"
    exit 1
fi

# Check if dev-server.py exists
if [ ! -f "dev-server.py" ]; then
    echo "❌ dev-server.py not found in current directory"
    echo "Please run this script from the jfsn-site directory"
    exit 1
fi

# Kill any existing server on port 3000
echo "🔍 Checking for existing servers on port 3000..."
if lsof -ti:3000 > /dev/null 2>&1; then
    echo "🔄 Found existing server, stopping it..."
    lsof -ti:3000 | xargs kill -9
    sleep 1
fi

# Start the development server
echo "✅ Starting development server..."
python3 dev-server.py
