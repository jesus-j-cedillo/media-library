#!/bin/bash

# GitHub Setup Script for Media Library Manager

echo "🚀 Media Library Manager - GitHub Setup"
echo "========================================"
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "❌ Git not initialized. Initializing now..."
    git init
else
    echo "✅ Git already initialized"
fi

# Check current status
echo ""
echo "📋 Current git status:"
git status --short

# Prompt for GitHub username
echo ""
read -p "Enter your GitHub username: " github_username

if [ -z "$github_username" ]; then
    echo "❌ GitHub username is required"
    exit 1
fi

# Prompt for repository name
echo ""
read -p "Enter repository name (default: MediaLibrary): " repo_name
repo_name=${repo_name:-MediaLibrary}

echo ""
echo "📝 Summary:"
echo "   GitHub User: $github_username"
echo "   Repository: $repo_name"
echo "   Remote URL: https://github.com/$github_username/$repo_name.git"
echo ""

read -p "Continue? (y/n): " confirm

if [ "$confirm" != "y" ]; then
    echo "❌ Cancelled"
    exit 0
fi

# Add all files
echo ""
echo "📦 Adding files..."
git add .

# Commit
echo ""
echo "💾 Creating initial commit..."
git commit -m "Initial commit: Media Library Manager POC

- React Native + Expo + TypeScript setup
- SQLite local database
- Camera integration for scanning
- Support for books, DVDs, CDs, vinyl records
- Manual entry fallback
- Basic CRUD operations"

# Add remote
echo ""
echo "🔗 Adding remote..."
git remote add origin "https://github.com/$github_username/$repo_name.git"

# Set main branch
git branch -M main

echo ""
echo "✅ Setup complete!"
echo ""
echo "📤 Next steps:"
echo "   1. Create the repository on GitHub:"
echo "      https://github.com/new"
echo "      Repository name: $repo_name"
echo "      (Keep it empty - no README, no .gitignore)"
echo ""
echo "   2. Then run:"
echo "      git push -u origin main"
echo ""
echo "   Or run this command now if you've already created the repo:"
read -p "Push to GitHub now? (y/n): " push_now

if [ "$push_now" = "y" ]; then
    echo ""
    echo "📤 Pushing to GitHub..."
    git push -u origin main
    echo ""
    echo "🎉 Done! Your repository is now on GitHub:"
    echo "   https://github.com/$github_username/$repo_name"
fi
