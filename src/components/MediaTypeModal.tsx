import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MediaType } from '../types/MediaType';

interface MediaTypeModalProps {
  visible: boolean;
  onSelect: (type: MediaType) => void;
  onCancel: () => void;
}

export const MediaTypeModal: React.FC<MediaTypeModalProps> = ({
  visible,
  onSelect,
  onCancel,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Select Media Type</Text>
          {(['book', 'dvd', 'cd', 'vinyl'] as MediaType[]).map((type) => (
            <TouchableOpacity
              key={type}
              style={styles.mediaTypeButton}
              onPress={() => onSelect(type)}
            >
              <Text style={styles.mediaTypeText}>{type.toUpperCase()}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={[styles.mediaTypeButton, styles.cancelButton]}
            onPress={onCancel}
          >
            <Text style={styles.mediaTypeText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  mediaTypeButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  cancelButton: {
    backgroundColor: '#666',
  },
  mediaTypeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
