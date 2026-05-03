import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

export default function VoiceInputModal({ visible, onClose, onResult }: { visible: boolean, onClose: () => void, onResult: (text: string) => void }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  const startListening = () => {
    setIsListening(true);
    setTranscript('Listening...');
    // Mocking voice recognition since it requires native modules not available in Expo Go
    setTimeout(() => {
      setTranscript('chest pain and shortness of breath');
      setIsListening(false);
      setTimeout(() => {
        onResult('chest pain and shortness of breath');
        onClose();
      }, 1000);
    }, 3000);
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Voice Search</Text>
          <Text style={styles.transcript}>{transcript}</Text>
          
          <TouchableOpacity 
            style={[styles.micBtn, isListening && styles.micBtnActive]} 
            onPress={isListening ? onClose : startListening}
          >
            {isListening ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Ionicons name="mic" size={40} color="#FFF" />
            )}
          </TouchableOpacity>
          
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
  title: { fontSize: 18, fontFamily: theme.typography.bold, color: theme.colors.text, marginBottom: 20 },
  transcript: { fontSize: 16, fontFamily: theme.typography.regular, color: theme.colors.textSecondary, marginBottom: 40, textAlign: 'center', minHeight: 40 },
  micBtn: { width: 80, height: 80, borderRadius: 40, backgroundColor: theme.colors.primary, justifyContent: 'center', alignItems: 'center', elevation: 4, marginBottom: 20 },
  micBtnActive: { backgroundColor: theme.colors.aiPurple },
  closeBtn: { padding: 12 },
  closeText: { fontSize: 14, fontFamily: theme.typography.bold, color: theme.colors.textSecondary }
});
