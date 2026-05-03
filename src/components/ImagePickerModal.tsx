import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { theme } from '../theme';

export default function ImagePickerModal({ visible, onClose, onImageSelected }: { visible: boolean, onClose: () => void, onImageSelected: (uri: string) => void }) {
  
  const handleCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera permissions to make this work!');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.5,
    });
    if (!result.canceled) {
      onImageSelected(result.assets[0].uri);
      onClose();
    }
  };

  const handleGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 0.5,
    });
    if (!result.canceled) {
      onImageSelected(result.assets[0].uri);
      onClose();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Analyze Injury with AI</Text>
          <Text style={styles.subtitle}>Take a photo of the injury for immediate guidance.</Text>
          
          <View style={styles.row}>
            <TouchableOpacity style={styles.btn} onPress={handleCamera}>
              <Ionicons name="camera" size={32} color={theme.colors.primary} />
              <Text style={styles.btnText}>Camera</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.btn} onPress={handleGallery}>
              <Ionicons name="image" size={32} color={theme.colors.aiPurple} />
              <Text style={styles.btnText}>Gallery</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: theme.colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: theme.spacing.xl, alignItems: 'center' },
  title: { fontSize: 18, fontFamily: theme.typography.bold, color: theme.colors.text, marginBottom: 8 },
  subtitle: { fontSize: 14, fontFamily: theme.typography.regular, color: theme.colors.textSecondary, marginBottom: 24, textAlign: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginBottom: 20 },
  btn: { alignItems: 'center', backgroundColor: '#F5F5F5', padding: 20, borderRadius: 16, width: 100 },
  btnText: { fontSize: 12, fontFamily: theme.typography.semiBold, color: theme.colors.text, marginTop: 8 },
  closeBtn: { padding: 12 },
  closeText: { fontSize: 14, fontFamily: theme.typography.bold, color: theme.colors.textSecondary }
});
