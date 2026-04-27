# OCR Implementation Guide

## Current Status

The Scanner component currently:
- ✅ Shows camera view
- ✅ Handles camera permissions
- ✅ Provides manual entry fallback
- ❌ Does NOT perform OCR text recognition yet

## Why OCR Isn't Implemented Yet

OCR (Optical Character Recognition) requires additional setup and has several implementation options. For the POC, we prioritized getting a working app with manual entry first.

## OCR Implementation Options

### Option 1: Google ML Kit (Recommended for Local OCR)

**Pros:**
- Works offline
- Fast and accurate
- Free
- Native iOS/Android support

**Cons:**
- Requires native module configuration
- Needs development build (won't work in Expo Go)

**Implementation:**
```bash
# Install
npx expo install expo-ml-kit

# Or use react-native-mlkit
npm install @react-native-ml-kit/text-recognition
```

**Code example:**
```typescript
import TextRecognition from '@react-native-ml-kit/text-recognition';

const recognizeText = async (imageUri: string) => {
  const result = await TextRecognition.recognize(imageUri);
  return result.text;
};
```

### Option 2: Tesseract.js (JavaScript OCR)

**Pros:**
- Pure JavaScript
- Works offline
- Open source

**Cons:**
- Slower than native solutions
- Larger bundle size
- Less accurate

**Implementation:**
```bash
npm install tesseract.js
```

**Code example:**
```typescript
import Tesseract from 'tesseract.js';

const recognizeText = async (imageUri: string) => {
  const { data: { text } } = await Tesseract.recognize(imageUri, 'eng');
  return text;
};
```

### Option 3: Cloud OCR Services (Network Required)

**Google Cloud Vision API:**
```bash
npm install @google-cloud/vision
```

**AWS Textract:**
```bash
npm install aws-sdk
```

**Pros:**
- Very accurate
- Supports many languages
- Handles complex layouts

**Cons:**
- Requires internet connection
- Costs money (after free tier)
- Violates "local-only" requirement

## Recommended Implementation Steps

### Step 1: Add Photo Capture

Update Scanner.tsx to capture photos:

```typescript
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRef } from 'react';

export const Scanner = ({ mediaType, onScanComplete, onCancel }) => {
  const cameraRef = useRef<CameraView>(null);
  
  const takePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      // photo.uri contains the image path
      await processImage(photo.uri);
    }
  };
  
  return (
    <CameraView ref={cameraRef} style={styles.camera} facing="back">
      <TouchableOpacity onPress={takePicture}>
        <Text>Capture</Text>
      </TouchableOpacity>
    </CameraView>
  );
};
```

### Step 2: Install ML Kit

```bash
npx expo install expo-ml-kit
npx expo prebuild --clean
```

### Step 3: Process Image with OCR

```typescript
import * as MLKit from 'expo-ml-kit';

const processImage = async (imageUri: string) => {
  try {
    const result = await MLKit.recognizeText(imageUri);
    
    // Parse the text to find title and author
    const lines = result.text.split('\n');
    const title = lines[0] || '';
    const author = lines[1] || '';
    
    onScanComplete(title, author);
  } catch (error) {
    Alert.alert('OCR Failed', 'Could not read text. Use manual entry.');
  }
};
```

### Step 4: Add Smart Text Parsing

```typescript
const parseBookCover = (text: string) => {
  const lines = text.split('\n').filter(line => line.trim());
  
  // Heuristics for finding title and author
  // - Title is usually largest text
  // - Author often has "by" before it
  // - ISBN, publisher info usually at bottom
  
  let title = '';
  let author = '';
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Look for "by Author Name"
    if (line.toLowerCase().includes('by ')) {
      author = line.replace(/by /i, '').trim();
      title = lines[i - 1] || title;
      break;
    }
  }
  
  // Fallback: first line is title, second is author
  if (!title) title = lines[0] || '';
  if (!author) author = lines[1] || '';
  
  return { title, author };
};
```

## Quick Start for Testing OCR

If you want to test OCR quickly without full implementation:

1. **Use Manual Entry** (already works)
2. **Add a "Capture" button** that takes a photo
3. **Show the photo** to user for confirmation
4. **Let user edit** the extracted text before saving

This gives you the workflow without perfect OCR accuracy.

## Future Enhancements

- [ ] Real-time text detection (no capture button needed)
- [ ] Highlight detected text regions
- [ ] Auto-crop to book cover
- [ ] Support multiple languages
- [ ] Barcode scanning for ISBN lookup
- [ ] Confidence scores for OCR results
- [ ] Batch scanning (multiple books at once)

## Testing OCR

When you implement OCR, test with:
- ✅ Clear, well-lit book covers
- ✅ High contrast text
- ✅ Standard fonts
- ❌ Handwritten text (usually fails)
- ❌ Stylized/decorative fonts (may fail)
- ❌ Poor lighting (will fail)
- ❌ Blurry images (will fail)

Always provide manual entry as fallback!

## Resources

- **Expo ML Kit**: https://docs.expo.dev/versions/latest/sdk/ml-kit/
- **Google ML Kit**: https://developers.google.com/ml-kit/vision/text-recognition
- **Tesseract.js**: https://tesseract.projectnaptha.com/
- **React Native Vision Camera**: https://react-native-vision-camera.com/

## Current POC Approach

For now, the app:
1. Shows camera view (visual feedback)
2. Displays "OCR coming soon" message
3. Provides working manual entry
4. Saves data to local SQLite

This lets you test the full workflow while OCR is being implemented.

---

**Bottom line:** OCR is complex and requires native modules. The current manual entry approach works perfectly for the POC and can be enhanced with OCR later.
