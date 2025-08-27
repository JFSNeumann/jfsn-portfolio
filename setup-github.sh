#!/bin/bash

# 🎨 JFSN Portfolio - GitHub Setup Script
# This script will set up your GitHub repository automatically

echo "🚀 Setting up GitHub repository for JFSN Portfolio..."
echo "=================================================="

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

# Check if we're in the right directory
if [ ! -f "README.md" ]; then
    echo "❌ Please run this script from the Website directory containing README.md"
    exit 1
fi

echo "✅ Git is installed and we're in the right directory"
echo ""

# Initialize git repository
echo "📁 Initializing Git repository..."
git init
echo "✅ Git repository initialized"
echo ""

# Add all files
echo "📦 Adding files to Git..."
git add .
echo "✅ Files added to Git"
echo ""

# Make initial commit
echo "💾 Making initial commit..."
git commit -m "🎨 Initial commit: JFSN Portfolio - Revolutionary Art Gallery"
echo "✅ Initial commit created"
echo ""

echo "🎯 NEXT STEPS:"
echo "=================================================="
echo "1. Go to GitHub.com and create a new repository named 'jfsn-portfolio'"
echo "2. Make it PUBLIC (for portfolio showcase)"
echo "3. DON'T initialize with README (we already have one)"
echo "4. Copy the repository URL"
echo "5. Run these commands in your terminal:"
echo ""
echo "   git remote add origin https://github.com/YOUR_USERNAME/jfsn-portfolio.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "🎉 Your portfolio will then be backed up on GitHub!"
echo ""
echo "💡 TIP: Replace 'YOUR_USERNAME' with your actual GitHub username"
