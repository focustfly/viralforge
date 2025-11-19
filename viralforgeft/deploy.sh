#!/bin/bash

# ViralForge GitHub Pages Deployment Script
# Author: MiniMax Agent
# Date: November 20, 2025

echo "🚀 ViralForge Deployment Script"
echo "================================="

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

# Check if user provided GitHub username
if [ -z "$1" ]; then
    echo "❌ Please provide your GitHub username"
    echo "Usage: ./deploy.sh yourusername"
    exit 1
fi

GITHUB_USERNAME=$1
REPO_NAME="viralforge"
REPO_URL="https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"

echo "📋 Deployment Configuration:"
echo "   GitHub Username: $GITHUB_USERNAME"
echo "   Repository: $REPO_NAME"
echo "   URL: $REPO_URL"
echo ""

# Check if we're in a git repository
if [ ! -d ".git" ]; then
    echo "🔄 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit: ViralForge platform - $(date)"
fi

# Create GitHub repository (requires GitHub CLI)
if command -v gh &> /dev/null; then
    echo "📁 Creating GitHub repository..."
    gh repo create $REPO_NAME --public --description "AI-Powered Video Creator & Repurposing Platform" --source=. --remote=origin --push
else
    echo "⚠️  GitHub CLI not found. Please create repository manually at:"
    echo "   https://github.com/new"
    echo "   Repository name: $REPO_NAME"
    echo "   Make it public"
    echo ""
    echo "Then run:"
    echo "   git remote add origin $REPO_URL"
    echo "   git branch -M main"
    echo "   git push -u origin main"
    echo ""
    read -p "Press Enter after creating the repository..."
fi

# Push to GitHub
echo "📤 Pushing to GitHub..."
git branch -M main
git remote add origin $REPO_URL 2>/dev/null || true
git push -u origin main

echo ""
echo "✅ Deployment initiated!"
echo ""
echo "📋 Next steps:"
echo "1. Go to: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
echo "2. Click 'Settings' tab"
echo "3. Scroll to 'Pages' in sidebar"
echo "4. Select 'GitHub Actions' as source"
echo "5. Wait 2-5 minutes for deployment"
echo ""
echo "🌐 Your site will be live at:"
echo "   https://$GITHUB_USERNAME.github.io/$REPO_NAME"
echo ""
echo "🔑 Admin Dashboard Access:"
echo "   URL: https://$GITHUB_USERNAME.github.io/$REPO_NAME"
echo "   Password: 2211"
echo ""
echo "🎬 Ready to create viral videos!"
echo ""

# Optional: Open GitHub repository
read -p "Open GitHub repository now? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    if command -v xdg-open &> /dev/null; then
        xdg-open "https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    elif command -v open &> /dev/null; then
        open "https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    else
        echo "Please open: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
    fi
fi