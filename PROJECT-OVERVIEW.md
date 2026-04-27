# Media Library Manager - Project Overview

## What We Built

A native iOS app for managing your physical media collection (books, DVDs, CDs, vinyl records) with local-only storage and OCR scanning capabilities.

## Key Features

🎯 **Local-First Architecture**
- All data stored in SQLite on device
- No external APIs or cloud services
- Complete privacy and offline functionality

📱 **Media Types Supported**
- Books
- DVDs
- CDs
- Vinyl Records

📷 **Scanning Capabilities**
- Camera integration for OCR text recognition
- Manual entry fallback
- Quick add workflow

💾 **Data Management**
- SQLite database for structured storage
- CRUD operations (Create, Read, Delete)
- Persistent local storage

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React Native | Cross-platform mobile framework |
| Expo | Development platform and tooling |
| TypeScript | Type-safe JavaScript |
| expo-sqlite | Local database storage |
| expo-camera | Camera access |
| react-native-vision-camera | Advanced camera features |
| vision-camera-ocr | OCR text recognition |

## Project Structure

```
MediaLibrary/
│
├── App.tsx                              # Main application entry
├── index.ts                             # Expo entry point
├── app.json                             # Expo configuration
├── package.json                         # Dependencies
├── tsconfig.json                        # TypeScript config
│
├── src/
│   ├── components/
│   │   ├── Scanner.tsx                  # Camera/OCR component
│   │   └── MediaList.tsx                # List view component
│   │
│   └── database/
│       └── db.ts                        # SQLite operations
│
├── assets/                              # App icons and images
│   ├── icon.png
│   ├── splash-icon.png
│   ├── adaptive-icon.png
│   └── favicon.png
│
├── scripts/
│   └── github-setup.sh                  # GitHub automation script
│
├── README.md                            # Main documentation
├── QUICKSTART.md                        # Quick start guide
├── SETUP.md                             # Detailed setup
├── CHECKLIST.md                         # Testing checklist
├── PROJECT-OVERVIEW.md                  # This file
└── .github-push-instructions.md         # GitHub guide
```

## Database Schema

```sql
CREATE TABLE media_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  mediaType TEXT NOT NULL,
  createdAt TEXT NOT NULL
);
```

### MediaItem Interface

```typescript
interface MediaItem {
  id?: number;
  title: string;
  author: string;
  mediaType: 'book' | 'dvd' | 'cd' | 'vinyl';
  createdAt: string;
}
```

## User Flow

1. **Launch App** → See list of all media items
2. **Tap + Button** → Modal appears with media type selection
3. **Select Type** → Camera view opens
4. **Scan or Enter** → Point camera at title/author OR tap "Manual Entry"
5. **Save** → Item added to SQLite database
6. **View** → Item appears in list
7. **Delete** → Swipe/tap to remove item

## Components

### App.tsx
- Main application container
- State management for items
- Modal for media type selection
- Orchestrates Scanner and MediaList

### Scanner.tsx
- Camera permission handling
- Camera view with overlay
- Manual entry fallback
- Scan completion callback

### MediaList.tsx
- FlatList rendering
- Item display with styling
- Delete functionality
- Empty state handling

### db.ts
- Database initialization
- CRUD operations
- Type-safe queries
- Async/await patterns

## Configuration

### app.json
- App metadata (name, version, slug)
- iOS bundle identifier
- Camera permissions
- Expo plugins (sqlite, camera)
- Icon and splash screen config

### Permissions
- **iOS**: Camera access for scanning
- **Storage**: Implicit (SQLite is local)

## Development Workflow

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on iOS simulator
npm run ios

# Run on physical device (USB)
npx expo run:ios --device

# Clear cache
npx expo start --clear
```

## Build & Deploy

### Development Build (Recommended)
```bash
npx expo run:ios --device
```

### Production Build (Future)
```bash
npx expo build:ios
```

## What's NOT Included (Future Enhancements)

- [ ] Advanced OCR with ML Kit integration
- [ ] Cover image capture and storage
- [ ] Search and filter functionality
- [ ] Sort options (by title, date, type)
- [ ] Edit existing items
- [ ] Export/backup functionality
- [ ] Statistics and insights
- [ ] Barcode scanning
- [ ] ISBN lookup
- [ ] Location/shelf tracking
- [ ] Condition ratings
- [ ] Purchase price tracking
- [ ] Lending/borrowing tracking

## Performance Considerations

- SQLite queries are async to avoid blocking UI
- FlatList for efficient list rendering
- Minimal re-renders with proper state management
- Camera view only mounted when needed

## Security & Privacy

- ✅ No network requests
- ✅ No data leaves device
- ✅ No analytics or tracking
- ✅ No user accounts or authentication needed
- ✅ Camera permission requested only when needed

## Testing Strategy

1. **Manual Testing**
   - Test on physical iPhone
   - Verify camera permissions
   - Test manual entry fallback
   - Verify database persistence

2. **Future Automated Testing**
   - Unit tests for database operations
   - Component tests for UI
   - Integration tests for workflows

## Known Limitations

1. **OCR Accuracy**: Text recognition depends on:
   - Lighting conditions
   - Text clarity and size
   - Camera stability
   - Font styles

2. **Manual Entry**: Required fallback for:
   - Poor lighting
   - Unusual fonts
   - Damaged covers
   - Handwritten text

3. **iOS Only**: Current setup is iOS-focused
   - Android support possible with additional config
   - Would need Android-specific permissions

## Dependencies

### Production
- expo: ~54.0.33
- expo-camera: ~17.0.10
- expo-sqlite: ~16.0.10
- expo-status-bar: ~3.0.9
- react: 19.1.0
- react-native: 0.81.5
- react-native-vision-camera: ^5.0.1
- vision-camera-ocr: ^1.0.0

### Development
- @types/react: ~19.1.0
- typescript: ~5.9.2

## File Sizes (Approximate)

- App.tsx: ~4KB
- Scanner.tsx: ~2KB
- MediaList.tsx: ~2KB
- db.ts: ~1KB
- Total source code: ~10KB
- node_modules: ~700 packages

## Git Repository

- Initialized with git
- .gitignore configured
- Ready to push to GitHub
- Helper script included

## Next Steps

1. ✅ Test the app locally
2. ✅ Install on your iPhone via USB
3. ✅ Verify camera and database work
4. ✅ Push to GitHub
5. ⏭️ Add more features as needed

## Support & Resources

- **Expo Docs**: https://docs.expo.dev
- **React Native Docs**: https://reactnative.dev
- **SQLite Docs**: https://docs.expo.dev/versions/latest/sdk/sqlite/
- **Camera Docs**: https://docs.expo.dev/versions/latest/sdk/camera/

## License

Private use only (no license specified).

---

**Created**: April 19, 2026  
**Version**: 1.0.0 (POC)  
**Platform**: iOS (iPhone)  
**Framework**: React Native + Expo  
**Language**: TypeScript
