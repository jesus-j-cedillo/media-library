import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { MediaType } from '@/types/MediaType';

interface ScannerProps {
  mediaType: MediaType;
  onScanComplete: (title: string, author: string) => void;
  onCancel: () => void;
}

export const Scanner: React.FC<ScannerProps> = ({ mediaType, onScanComplete, onCancel }) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedText, setScannedText] = useState<string>('');

  if (!permission) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Loading camera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Camera permission required</Text>
        <Text style={styles.instructions}>
          This app needs camera access to scan book and media titles
        </Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={onCancel}>
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleManualEntry = () => {
    Alert.prompt(
      'Enter Title',
      'Enter the title manually',
      (title) => {
        if (title) {
          Alert.prompt(
            'Enter Author/Artist',
            'Enter the author or artist',
            (author) => {
              if (author) {
                onScanComplete(title, author);
              }
            }
          );
        }
      }
    );
  };

  // TODO: Implement OCR scanning
  // For full OCR functionality, you would:
  // 1. Take a photo with camera.takePictureAsync()
  // 2. Process it with an OCR library like:
  //    - expo-image-manipulator + tesseract.js
  //    - Google ML Kit via react-native-mlkit
  //    - AWS Textract or Google Vision API (requires network)
  // 3. Parse the text to extract title and author
  // 4. Call onScanComplete(title, author)

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing="back" />
      <View style={styles.overlay}>
        <Text style={styles.instructions}>
          Point camera at {mediaType} title and author
        </Text>
        <Text style={styles.ocrNote}>
          📸 OCR scanning coming soon! Use Manual Entry for now.
        </Text>
        {scannedText ? (
          <Text style={styles.scannedText}>{scannedText}</Text>
        ) : null}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={handleManualEntry}>
            <Text style={styles.buttonText}>Manual Entry</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={onCancel}>
            <Text style={styles.buttonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  instructions: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
  },
  ocrNote: {
    color: '#FFA726',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 10,
    fontStyle: 'italic',
  },
  scannedText: {
    color: '#4CAF50',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 10,
  },
  message: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  button: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: '#f44336',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
