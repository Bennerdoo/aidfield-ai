import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Switch, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { theme } from '../theme';
import { getSettings } from '../db/sqliteService';

export default function SettingsScreen() {
  const { state, dispatch } = useAppContext();
  const { settings } = state;
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function load() {
      const s = await getSettings();
      if (s && Object.keys(s).length > 0) {
        dispatch({ type: 'UPDATE_SETTINGS', payload: {
          language: s.language as any || 'en',
          ai_enabled: s.ai_enabled === '1',
          offline_only_mode: s.offline_only_mode === '1',
          tts_speed: parseFloat(s.tts_speed) || 0.85
        }});
      }
      setLoaded(true);
    }
    load();
  }, []);

  const toggleLang = () => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: { language: settings.language === 'en' ? 'sw' : 'en' } });
  };

  const toggleAI = () => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: { ai_enabled: !settings.ai_enabled } });
  };

  const toggleOffline = () => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: { offline_only_mode: !settings.offline_only_mode } });
  };

  if (!loaded) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <Text style={styles.sectionTitle}>PREFERENCES</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="language" size={24} color={theme.colors.primary} />
              <Text style={styles.rowText}>Language / Lugha</Text>
            </View>
            <TouchableOpacity style={styles.langBtn} onPress={toggleLang}>
              <Text style={styles.langBtnText}>{settings.language === 'en' ? 'English' : 'Swahili'}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="volume-high" size={24} color={theme.colors.primary} />
              <Text style={styles.rowText}>Text-to-Speech Speed</Text>
            </View>
            <Text style={styles.rowVal}>{settings.tts_speed}x</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>CONNECTIVITY & AI</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="pulse" size={24} color={theme.colors.aiPurple} />
              <Text style={styles.rowText}>Use AI when online</Text>
            </View>
            <Switch 
              value={settings.ai_enabled} 
              onValueChange={toggleAI} 
              trackColor={{ true: theme.colors.aiPurple }}
            />
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="cloud-offline" size={24} color={theme.colors.textSecondary} />
              <Text style={styles.rowText}>Force Offline Mode</Text>
            </View>
            <Switch 
              value={settings.offline_only_mode} 
              onValueChange={toggleOffline}
              trackColor={{ true: theme.colors.warning }}
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>ABOUT</Text>
        <View style={styles.card}>
          <Text style={styles.aboutText}>AidField is an offline-first emergency assistant.</Text>
          <Text style={styles.aboutSub}>Version 1.0.0</Text>
          <Text style={styles.disclaimer}>DISCLAIMER: This app provides general guidance and is not a substitute for professional medical advice. Always call emergency services in critical situations.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { paddingTop: 60, paddingHorizontal: theme.spacing.md, paddingBottom: 20, backgroundColor: theme.colors.surface, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  title: { fontSize: 24, fontFamily: theme.typography.bold, color: theme.colors.text },
  scrollContent: { padding: theme.spacing.md },
  sectionTitle: { fontSize: 12, fontFamily: theme.typography.bold, color: theme.colors.textSecondary, marginBottom: theme.spacing.sm, marginTop: theme.spacing.sm },
  card: { backgroundColor: '#FFF', borderRadius: theme.borderRadius.md, padding: theme.spacing.md, marginBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 },
  rowLeft: { flexDirection: 'row', alignItems: 'center' },
  rowText: { fontSize: 15, fontFamily: theme.typography.semiBold, color: theme.colors.text, marginLeft: 12 },
  rowVal: { fontSize: 14, fontFamily: theme.typography.bold, color: theme.colors.textSecondary },
  langBtn: { backgroundColor: '#F5F5F5', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 },
  langBtnText: { fontSize: 12, fontFamily: theme.typography.bold, color: theme.colors.primary },
  divider: { height: 1, backgroundColor: theme.colors.border, marginVertical: 4 },
  aboutText: { fontSize: 14, fontFamily: theme.typography.regular, color: theme.colors.text, marginBottom: 4 },
  aboutSub: { fontSize: 12, fontFamily: theme.typography.regular, color: theme.colors.textSecondary, marginBottom: 16 },
  disclaimer: { fontSize: 11, fontFamily: theme.typography.regular, color: theme.colors.warning, fontStyle: 'italic' }
});
