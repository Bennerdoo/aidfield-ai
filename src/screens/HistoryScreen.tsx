import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { theme } from '../theme';
import { getHistory } from '../db/sqliteService';
import { HistoryEntry } from '../types';

export default function HistoryScreen() {
  const navigation = useNavigation<any>();
  const isFocused = useIsFocused();
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (isFocused) {
        const hist = await getHistory();
        setHistory(hist);
        setLoading(false);
      }
    }
    load();
  }, [isFocused]);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color={theme.colors.primary} /></View>;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Recent Activity</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {history.length === 0 ? (
          <Text style={styles.noHistory}>No history yet.</Text>
        ) : (
          history.map(entry => {
            const isAI = entry.response_type === 'ai';
            return (
              <TouchableOpacity 
                key={entry.id} 
                style={styles.historyCard}
                onPress={() => {
                  if (isAI && entry.ai_analysis) {
                    navigation.navigate('Scenario', { aiData: JSON.parse(entry.ai_analysis) });
                  } else if (entry.scenario_id) {
                    navigation.navigate('Scenario', { scenarioId: entry.scenario_id });
                  }
                }}
              >
                <View style={[styles.iconBox, { backgroundColor: isAI ? theme.colors.aiPurple : '#1976D2' }]}>
                  <Ionicons name={isAI ? "pulse" : "book"} size={20} color="#FFF" />
                </View>
                <View style={styles.info}>
                  <Text style={styles.entryTitle} numberOfLines={1}>
                    {entry.query_text || (isAI ? 'AI Analysis' : 'Scenario Viewed')}
                  </Text>
                  <View style={styles.metaRow}>
                    <Text style={styles.dateText}>{new Date(entry.started_at).toLocaleDateString()}</Text>
                    <View style={[styles.badge, { backgroundColor: isAI ? '#EDE7F6' : '#E3F2FD' }]}>
                      <Text style={[styles.badgeText, { color: isAI ? theme.colors.aiPurple : '#1976D2' }]}>
                        {isAI ? 'AI' : 'Offline'}
                      </Text>
                    </View>
                  </View>
                </View>
                <Ionicons name={entry.is_bookmarked ? "bookmark" : "bookmark-outline"} size={20} color={entry.is_bookmarked ? theme.colors.warning : theme.colors.border} />
              </TouchableOpacity>
            )
          })
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { paddingTop: 60, paddingHorizontal: theme.spacing.md, paddingBottom: 20, backgroundColor: theme.colors.surface, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  title: { fontSize: 24, fontFamily: theme.typography.bold, color: theme.colors.text },
  scrollContent: { padding: theme.spacing.md },
  noHistory: { textAlign: 'center', color: theme.colors.textSecondary, marginTop: 20, fontFamily: theme.typography.regular },
  historyCard: { backgroundColor: '#FFF', borderRadius: theme.borderRadius.md, padding: theme.spacing.md, marginBottom: 8, flexDirection: 'row', alignItems: 'center' },
  iconBox: { width: 40, height: 40, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  info: { flex: 1 },
  entryTitle: { fontSize: 14, fontFamily: theme.typography.bold, color: theme.colors.text, marginBottom: 4 },
  metaRow: { flexDirection: 'row', alignItems: 'center' },
  dateText: { fontSize: 11, fontFamily: theme.typography.regular, color: theme.colors.textSecondary, marginRight: 8 },
  badge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  badgeText: { fontSize: 9, fontFamily: theme.typography.bold },
});
