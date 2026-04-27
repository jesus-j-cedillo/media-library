# Pre-Launch Checklist

## ✅ Completed Setup

- [x] Expo project created with TypeScript template
- [x] Dependencies installed (expo-camera, expo-sqlite, vision-camera-ocr)
- [x] Database module created (SQLite setup and queries)
- [x] Scanner component created (camera + manual entry)
- [x] MediaList component created (display items)
- [x] Main App.tsx implemented (full workflow)
- [x] Camera permissions configured in app.json
- [x] iOS bundle identifier set
- [x] TypeScript compilation verified (no errors)
- [x] .gitignore configured
- [x] Git repository initialized
- [x] Documentation created (README, SETUP, QUICKSTART)
- [x] GitHub helper script created

## 📋 Before First Run

- [ ] Navigate to project: `cd MediaLibrary`
- [ ] Verify dependencies: `npm install` (already done, but verify)
- [ ] Start dev server: `npm start`
- [ ] Test in simulator: Press `i` in terminal

## 📱 Before iPhone Install

- [ ] Connect iPhone via USB
- [ ] Trust computer on iPhone (Settings > General > Device Management)
- [ ] Unlock iPhone
- [ ] Run: `npx expo run:ios --device`
- [ ] Wait for build to complete (~5-10 minutes first time)
- [ ] Trust developer certificate on iPhone (Settings > General > Device Management)

## 🧪 Testing Checklist

### Basic Functionality
- [ ] App launches without crashes
- [ ] Header displays "My Media Library"
- [ ] Item count shows "0 items" initially
- [ ] + button is visible at bottom right

### Add Item Flow
- [ ] Tap + button opens media type modal
- [ ] Modal shows 4 options: BOOK, DVD, CD, VINYL
- [ ] Selecting a type opens camera view
- [ ] Camera permission prompt appears (first time)
- [ ] Granting permission shows camera feed
- [ ] "Manual Entry" button is visible
- [ ] "Cancel" button is visible

### Manual Entry
- [ ] Tap "Manual Entry" shows title prompt
- [ ] Enter title, shows author prompt
- [ ] Enter author, item is added
- [ ] Success alert appears
- [ ] Returns to main list
- [ ] New item appears in list

### List View
- [ ] Item shows media type badge
- [ ] Item shows title
- [ ] Item shows author
- [ ] Delete button is visible
- [ ] Tapping delete shows confirmation
- [ ] Confirming delete removes item
- [ ] Empty state shows when no items

### Data Persistence
- [ ] Close app completely
- [ ] Reopen app
- [ ] Items are still there (SQLite persistence)

### Camera (if working)
- [ ] Camera view shows live feed
- [ ] Instructions text is visible
- [ ] Can cancel back to main screen

## 🐛 Known Issues to Check

- [ ] Camera permission denied → Check iPhone Settings
- [ ] OCR not working → Expected in POC, use manual entry
- [ ] Build errors → Run `npx expo prebuild --clean`
- [ ] Database errors → Check console logs

## 📤 Before GitHub Push

- [ ] All files committed: `git status`
- [ ] No sensitive data in code
- [ ] README.md is complete
- [ ] .gitignore excludes node_modules
- [ ] GitHub repository created (empty)
- [ ] Remote added: `git remote -v`
- [ ] Ready to push: `git push -u origin main`

## 🚀 Post-Push Verification

- [ ] Repository visible on GitHub
- [ ] README displays correctly
- [ ] All source files present
- [ ] node_modules NOT pushed
- [ ] .git folder NOT pushed (GitHub creates its own)

## 📝 Optional Enhancements

- [ ] Customize app icon (replace assets/icon.png)
- [ ] Customize splash screen (replace assets/splash-icon.png)
- [ ] Change color scheme in App.tsx styles
- [ ] Add more media types
- [ ] Implement search functionality
- [ ] Add edit functionality
- [ ] Add cover image capture

## 🎯 Success Criteria

Your POC is successful if:

1. ✅ App installs on your iPhone
2. ✅ You can add items manually
3. ✅ Items persist after closing app
4. ✅ You can delete items
5. ✅ Camera opens (even if OCR doesn't work yet)
6. ✅ Code is pushed to GitHub

## 📞 Need Help?

If stuck, check:
1. Console logs in terminal
2. Xcode console (if using Xcode)
3. Expo documentation
4. PROJECT-OVERVIEW.md for architecture details
5. SETUP.md for detailed instructions

## 🎉 You're Done When...

- App runs on your iPhone
- You can add and delete items
- Data persists between sessions
- Code is safely on GitHub
- You're ready to iterate and add features

---

**Current Status**: Ready for first run! 🚀

Start with: `cd MediaLibrary && npm start`
