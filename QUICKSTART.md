# Quick Start Guide

## What You Have

A fully scaffolded React Native iOS app for managing your physical media library with:

✅ TypeScript + Expo setup  
✅ SQLite database (local storage)  
✅ Camera integration  
✅ Support for Books, DVDs, CDs, Vinyl  
✅ Manual entry fallback  
✅ Clean UI with list view  

## Run It Now

```bash
cd MediaLibrary
npm start
```

Press `i` for iOS simulator, or scan QR code with Expo Go on your iPhone.

## Install on Your iPhone (USB)

For full functionality including camera:

```bash
cd MediaLibrary
npx expo run:ios --device
```

Make sure your iPhone is:
- Connected via USB
- Trusted (check iPhone settings)
- Unlocked during build

## Push to GitHub

### Option 1: Use the script

```bash
cd MediaLibrary
./scripts/github-setup.sh
```

### Option 2: Manual

```bash
cd MediaLibrary

# Check what's ready to commit
git status

# Add everything
git add .

# Commit
git commit -m "Initial commit: Media Library Manager"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

## Project Structure

```
MediaLibrary/
├── App.tsx                          # Main app
├── src/
│   ├── components/
│   │   ├── Scanner.tsx              # Camera view
│   │   └── MediaList.tsx            # Item list
│   └── database/
│       └── db.ts                    # SQLite operations
├── app.json                         # Expo config
├── README.md                        # Full documentation
├── SETUP.md                         # Detailed setup guide
└── scripts/
    └── github-setup.sh              # GitHub helper script
```

## How It Works

1. Tap **+** button
2. Select media type (Book/DVD/CD/Vinyl)
3. Camera opens - point at title/author
4. Or tap "Manual Entry" to type it in
5. Item saved to local SQLite database
6. View all items in list
7. Swipe to delete

## Next Steps

- Test the app on your device
- Customize the UI/colors
- Add more features (search, filters, images)
- Push to GitHub when ready

## Need Help?

Check:
- `README.md` - Full documentation
- `SETUP.md` - Detailed setup instructions
- Expo docs: https://docs.expo.dev

## Common Commands

```bash
# Start dev server
npm start

# Run on device
npx expo run:ios --device

# Run on simulator
npx expo run:ios

# Clear cache
npx expo start --clear

# Check for issues
npm run ios
```

That's it! You're ready to go. 🚀
