import React, { useState, useEffect } from 'react';
import { StyleSheet, View, TouchableOpacity, Text, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { setupDatabase, addMediaItem, getAllMediaItems, deleteMediaItem, MediaItem } from '@/database/db';
import { MediaList } from '@/components/MediaList';
import { Scanner } from '@/components/Scanner';
import { MediaTypeModal } from '@/components/MediaTypeModal';
import { MediaType } from '@/types/MediaType';

export default function App() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [selectedMediaType, setSelectedMediaType] = useState<MediaType | null>(null);
  const [showMediaTypeModal, setShowMediaTypeModal] = useState(false);

  useEffect(() => {
    setupDatabase()
      .then(setItems)
      .catch(() => Alert.alert('Error', 'Failed to initialize database'));
  }, []);

  const updateItems = async () => {
    try {
      const allItems = await getAllMediaItems();
      setItems(allItems);
    } catch (error) {
      Alert.alert('Error', 'Failed to load items');
    }
  };

  const saveMediaItem = async (title: string, author: string, mediaType: MediaType) => {
    try {
      await addMediaItem({
        title,
        author,
        mediaType,
        createdAt: new Date().toISOString(),
      });
      await updateItems();
      Alert.alert('Success', 'Item added to library!');
    } catch (error) {
      Alert.alert('Error', 'Failed to add item');
    }
  };

  const handleAddPress = () => {
    setShowMediaTypeModal(true);
  };

  const handleMediaTypeSelect = (type: MediaType) => {
    setSelectedMediaType(type);
    setShowMediaTypeModal(false);
    setIsScanning(true);
  };

  const handleScanComplete = async (title: string, author: string) => {
    if (!selectedMediaType) return;

    await saveMediaItem(title, author, selectedMediaType);
    setIsScanning(false);
    setSelectedMediaType(null);
  };

  const handleDelete = async (id: number) => {
    Alert.alert(
      'Delete Item',
      'Are you sure you want to delete this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteMediaItem(id);
              await updateItems();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete item');
            }
          },
        },
      ]
    );
  };

  const handleCancelScan = () => {
    setIsScanning(false);
    setSelectedMediaType(null);
  };

  if (isScanning && selectedMediaType) {
    return (
      <Scanner
        mediaType={selectedMediaType}
        onScanComplete={handleScanComplete}
        onCancel={handleCancelScan}
      />
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Media Library</Text>
        <Text style={styles.headerCount}>{items.length} items</Text>
      </View>
      
      <MediaList items={items} onDelete={handleDelete} />

      <TouchableOpacity style={styles.fab} onPress={handleAddPress}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <MediaTypeModal
        visible={showMediaTypeModal}
        onSelect={handleMediaTypeSelect}
        onCancel={() => setShowMediaTypeModal(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2196F3',
    padding: 20,
    paddingTop: 60,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerCount: {
    fontSize: 14,
    color: '#fff',
    marginTop: 4,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  fabText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
  },
});
