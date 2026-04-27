# Setup Instructions

## Initial Setup (Already Done)

The project has been scaffolded with:
- ✅ Expo + TypeScript
- ✅ SQLite database for local storage
- ✅ Camera permissions configured
- ✅ Basic UI components (Scanner, MediaList)
- ✅ Main app with media type selection

## Next Steps

### 1. Test the App Locally

First, make sure everything works:

```bash
cd MediaLibrary
npm start
```

This will start the Expo development server. You can test in:
- iOS Simulator (press `i`)
- Your iPhone via Expo Go app (scan QR code)

**Note:** For full OCR functionality, you'll need a development build (see below).

### 2. Build for Your iPhone (USB Install)

To get OCR working and install directly to your iPhone:

```bash
# Connect your iPhone via USB
# Make sure it's trusted in Settings

# Build and install
npx expo run:ios --device
```

This will:
- Generate the native iOS project
- Build the app
- Install it on your connected iPhone

### 3. Create GitHub Repository

Once you've tested and are ready to push to GitHub:

```bash
# The repo is already initialized with git
# Check status
git status

# Add all files
git add .

# Commit
git commit -m "Initial commit: Media Library Manager POC"

# Create a new repository on GitHub (via web interface)
# Then add the remote and push:
git remote add origin https://github.com/YOUR_USERNAME/MediaLibrary.git
git branch -M main
git push -u origin main
```

### 4. Development Workflow

```bash
# Start development server
npm start

# Run on iOS device
npx expo run:ios --device

# Run on iOS simulator
npx expo run:ios

# Clear cache if needed
npx expo start --clear
```

## Troubleshooting

### "No devices found"
- Make sure iPhone is connected via USB
- Trust the computer on your iPhone
- Check that iPhone is unlocked

### "Signing requires a development team"
- Open `ios/MediaLibrary.xcworkspace` in Xcode
- Select your Apple ID in Signing & Capabilities
- Select your team

### Camera not working
- Check app permissions in iPhone Settings
- Make sure you're using a development build, not Expo Go

### OCR not detecting text
- For this POC, we're using expo-camera which has basic capabilities
- OCR integration with vision-camera-ocr requires additional native setup
- Use "Manual Entry" button as fallback

## What's Included

- **Database**: SQLite with schema for media items (title, author, type, date)
- **Scanner**: Camera view with manual entry fallback
- **List View**: Display all items with delete functionality
- **Media Types**: Book, DVD, CD, Vinyl support
- **Local Storage**: Everything stored on device, no cloud

## What's NOT Included (Future)

- Advanced OCR text recognition (needs additional native config)
- Cover image storage
- Search/filter functionality
- Export/backup
- Statistics

## File Structure

```
MediaLibrary/
├── App.tsx                      # Main app entry point
├── src/
│   ├── components/
│   │   ├── Scanner.tsx          # Camera scanning UI
│   │   └── MediaList.tsx        # List of media items
│   └── database/
│       └── db.ts                # SQLite setup and queries
├── app.json                     # Expo config (permissions, plugins)
├── package.json                 # Dependencies
└── README.md                    # Documentation
```

## Ready to Code!

The foundation is set up. You can now:
1. Test the basic functionality
2. Enhance the OCR integration
3. Add more features as needed
4. Push to GitHub when ready

Happy coding! 🚀
