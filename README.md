# Media Library Manager

A local-first iOS app for managing your physical media collection (books, DVDs, CDs, vinyl records) with OCR scanning capabilities.

## Features

- 📚 Track books, DVDs, CDs, and vinyl records
- 📷 OCR scanning to quickly add items (camera-based text recognition)
- 💾 100% local storage using SQLite (no cloud, no external APIs)
- 🔒 All data stays on your iPhone
- ✏️ Manual entry option for items that don't scan well

## Tech Stack

- React Native + Expo
- TypeScript
- expo-sqlite (local database)
- expo-camera + vision-camera-ocr (OCR scanning)

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Xcode (for iOS development)
- An iPhone for testing

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install Expo CLI globally (if not already installed):
```bash
npm install -g expo-cli
```

3. Generate native iOS project:
```bash
npx expo prebuild --platform ios
```

## Running on Your iPhone

### Option 1: Expo Go (Quick Test - Limited OCR)
```bash
npm start
```
Scan the QR code with your iPhone camera and open in Expo Go app.

**Note:** OCR features may not work fully in Expo Go due to native module limitations.

### Option 2: Development Build (Recommended for Full Features)

1. Build a development client:
```bash
npx expo run:ios
```

2. Connect your iPhone via USB
3. Select your device in Xcode when prompted
4. The app will install and run on your device

### Option 3: Direct USB Install

1. Connect iPhone via USB
2. Trust the computer on your iPhone
3. Run:
```bash
npx expo run:ios --device
```

## Project Structure

```
MediaLibrary/
├── src/
│   ├── components/
│   │   ├── Scanner.tsx       # Camera/OCR scanning component
│   │   └── MediaList.tsx     # List view of media items
│   └── database/
│       └── db.ts             # SQLite database setup and queries
├── App.tsx                   # Main app component
├── app.json                  # Expo configuration
└── package.json
```

## Usage

1. Tap the **+** button to add a new item
2. Select media type (Book, DVD, CD, or Vinyl)
3. Point camera at the title and author/artist
4. Or use "Manual Entry" to type it in
5. Item is saved locally to your device
6. Swipe to delete items

## Database Schema

```sql
CREATE TABLE media_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  mediaType TEXT NOT NULL,  -- 'book' | 'dvd' | 'cd' | 'vinyl'
  createdAt TEXT NOT NULL
);
```

## Future Enhancements (Not in POC)

- Cover image storage
- Search and filter
- Condition tracking
- Location/shelf organization
- Export/backup functionality
- Statistics and insights

## Troubleshooting

**Camera permission denied:**
- Go to iPhone Settings > Privacy > Camera
- Enable permission for the app

**Build errors:**
- Clean build: `npx expo prebuild --clean`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`

**OCR not working:**
- Make sure you're using a development build, not Expo Go
- Ensure good lighting when scanning
- Use manual entry as fallback

## License

Private use only.
