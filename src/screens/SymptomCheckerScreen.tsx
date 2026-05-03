import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme';
import { useAppContext } from '../context/AppContext';
import { analyzeSymptomsWithTimeout } from '../api/geminiClient';
import { parseGeminiResponse } from '../api/responseFormatter';
import { routeQueryOffline } from '../engine/scenarioRouter';
import { saveHistory } from '../db/sqliteService';

const SYMPTOMS = [
  'Chest Pain', 'Difficulty Breathing', 'Bleeding', 'Unconscious', 
  'Seizure', 'Burns', 'Fracture', 'Vomiting', 'Choking', 'Allergic Reaction'
];

export default function SymptomCheckerScreen() {
  const navigation = useNavigation<any>();
  const { state } = useAppContext();
  const [selected, setSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const toggleSymptom = (s: string) => {
    setSelected(prev => prev.includes(s) ? prev.filter(i => i !== s) : [...prev, s]);
  };

  const handleAnalyze = async () => {
    if (selected.length === 0) return;
    setLoading(true);
    
    const query = selected.join(', ');
    const isSwahili = state.settings.language === 'sw';
    
    if (state.connectivity.isAIReady) {
      try {
        const aiResponse = await analyzeSymptomsWithTimeout(query, isSwahili);
        const parsed = parseGeminiResponse(aiResponse, query);
        
        if (parsed) {
          await saveHistory({
            scenario_id: null,
            query_text: query,
            response_type: 'ai',
            ai_analysis: JSON.stringify(parsed),
            started_at: new Date().toISOString(),
            completed_at: new Date().toISOString(),
            is_bookmarked: false
          });
          setLoading(false);
          navigation.navigate('Scenario', { aiData: parsed });
          return;
        }
      } catch (err) {
        console.log("AI failed, falling back to offline", err);
      }
    }
    
    // Offline Fallback
    const offlineMatches = await routeQueryOffline(query);
    if (offlineMatches.length > 0) {
      const topMatch = offlineMatches[0];
      await saveHistory({
        scenario_id: topMatch.scenario.id,
        query_text: query,
        response_type: 'offline',
        ai_analysis: null,
        started_at: new Date().toISOString(),
        completed_at: new Date().toISOString(),
        is_bookmarked: false
      });
      setLoading(false);
      navigation.navigate('Scenario', { scenarioId: topMatch.scenario.id });
    } else {
      setLoading(false);
      Alert.alert('No Match', 'Could not find a specific scenario for these symptoms. Please check the full list.');
      navigation.navigate('Search', { screen: 'SearchMain' });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Symptom Checker</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.subtitle}>Select all symptoms that apply:</Text>
        
        <View style={styles.chipGrid}>
          {SYMPTOMS.map(s => {
            const isSel = selected.includes(s);
            return (
              <TouchableOpacity 
                key={s} 
                style={[styles.chip, isSel && styles.chipSel]} 
                onPress={() => toggleSymptom(s)}
              >
                <Text style={[styles.chipText, isSel && styles.chipTextSel]}>{s}</Text>
              </TouchableOpacity>
            )
          })}
        </View>

        <Text style={styles.subtitle}>Quick Assessment:</Text>
        <View style={styles.card}>
          <Text style={styles.qText}>Is the person conscious?</Text>
          <View style={styles.row}>
            <TouchableOpacity style={styles.btnOff}><Text style={styles.btnTextOff}>YES</Text></TouchableOpacity>
            <TouchableOpacity style={styles.btnOff}><Text style={styles.btnTextOff}>NO</Text></TouchableOpacity>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.qText}>Are they breathing?</Text>
          <View style={styles.row}>
            <TouchableOpacity style={styles.btnOff}><Text style={styles.btnTextOff}>YES</Text></TouchableOpacity>
            <TouchableOpacity style={styles.btnOff}><Text style={styles.btnTextOff}>NO</Text></TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.analyzeBtn, selected.length === 0 && styles.analyzeBtnDisabled]} 
          onPress={handleAnalyze}
          disabled={selected.length === 0 || loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <>
              <Ionicons name={state.connectivity.isAIReady ? "pulse" : "search"} size={20} color="#FFF" />
              <Text style={styles.analyzeText}>
                {state.connectivity.isAIReady ? "Analyze with AI" : "Find Guide (Offline)"}
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { paddingTop: 60, paddingHorizontal: theme.spacing.md, paddingBottom: 16, backgroundColor: theme.colors.surface, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  backBtn: { marginRight: 16 },
  title: { fontSize: 20, fontFamily: theme.typography.bold, color: theme.colors.text },
  scrollContent: { padding: theme.spacing.md },
  subtitle: { fontSize: 14, fontFamily: theme.typography.bold, color: theme.colors.text, marginBottom: 12, marginTop: 8 },
  chipGrid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 },
  chip: { backgroundColor: '#FFF', borderWidth: 1, borderColor: theme.colors.border, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, marginRight: 8, marginBottom: 8 },
  chipSel: { backgroundColor: theme.colors.aiPurple, borderColor: theme.colors.aiPurple },
  chipText: { fontSize: 13, fontFamily: theme.typography.semiBold, color: theme.colors.text },
  chipTextSel: { color: '#FFF' },
  card: { backgroundColor: '#FFF', padding: 16, borderRadius: theme.borderRadius.md, marginBottom: 12 },
  qText: { fontSize: 14, fontFamily: theme.typography.semiBold, color: theme.colors.text, marginBottom: 12 },
  row: { flexDirection: 'row' },
  btnOff: { flex: 1, borderWidth: 1, borderColor: theme.colors.border, borderRadius: 8, paddingVertical: 8, alignItems: 'center', marginHorizontal: 4 },
  btnTextOff: { fontSize: 12, fontFamily: theme.typography.bold, color: theme.colors.textSecondary },
  footer: { padding: theme.spacing.md, backgroundColor: theme.colors.surface, borderTopWidth: 1, borderTopColor: theme.colors.border },
  analyzeBtn: { backgroundColor: theme.colors.aiPurple, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 14, borderRadius: theme.borderRadius.full },
  analyzeBtnDisabled: { backgroundColor: '#BDBDBD' },
  analyzeText: { color: '#FFF', fontSize: 16, fontFamily: theme.typography.bold, marginLeft: 8 }
});
