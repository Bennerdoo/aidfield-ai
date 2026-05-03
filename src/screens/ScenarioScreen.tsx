import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { theme } from '../theme';
import { getFullScenario } from '../db/sqliteService';
import { ScenarioResult } from '../types';
import * as Speech from 'expo-speech';
import { useAppContext } from '../context/AppContext';

export default function ScenarioScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation();
  const { scenarioId, aiData } = route.params || {};
  const { state } = useAppContext();
  
  const [data, setData] = useState<ScenarioResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    async function load() {
      if (aiData) {
        setData(aiData);
      } else if (scenarioId) {
        const full = await getFullScenario(scenarioId);
        setData(full);
      }
      setLoading(false);
    }
    load();
    return () => { Speech.stop(); };
  }, [scenarioId, aiData]);

  const handlePlay = async () => {
    if (!data) return;
    if (isPlaying) {
      Speech.stop();
      setIsPlaying(false);
      setActiveStep(0);
      return;
    }
    
    setIsPlaying(true);
    for (let i = 0; i < data.steps.length; i++) {
      setActiveStep(i + 1);
      const stepText = state.settings.language === 'sw' 
        ? data.steps[i].instruction_sw || data.steps[i].instruction 
        : data.steps[i].instruction;
        
      await new Promise<void>((resolve) => {
        Speech.speak(stepText, {
          rate: state.settings.tts_speed,
          language: state.settings.language === 'sw' ? 'sw-KE' : 'en-US',
          onDone: () => resolve()
        });
      });
      // Small pause between steps
      await new Promise(r => setTimeout(r, 1000));
    }
    setIsPlaying(false);
    setActiveStep(0);
  };

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color={theme.colors.primary} /></View>;
  }
  
  if (!data) {
    return <View style={styles.center}><Text>Scenario not found.</Text></View>;
  }

  const { scenario, steps, resources } = data;
  const isSwahili = state.settings.language === 'sw';
  const title = isSwahili ? scenario.title_sw || scenario.title : scenario.title;
  const description = isSwahili ? scenario.description_sw || scenario.description : scenario.description;
  const badgeColor = scenario.urgency_level === 'critical' ? theme.colors.primary : 
                     scenario.urgency_level === 'high' ? theme.colors.warning : 
                     theme.colors.success;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: badgeColor }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        
        <View style={styles.headerTop}>
          <View style={styles.urgencyPill}>
            <Text style={styles.urgencyText}>{scenario.urgency_level.toUpperCase()}</Text>
          </View>
          <Ionicons name="bookmark-outline" size={24} color="#FFF" />
        </View>
        
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{description}</Text>
        
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${(activeStep / steps.length) * 100}%` }]} />
          <Text style={styles.progressText}>{activeStep || 0}/{steps.length}</Text>
        </View>
      </View>
      
      {/* Action Bar */}
      <View style={styles.actionBar}>
        <TouchableOpacity style={styles.callBtn}>
          <Ionicons name="call" size={16} color="#FFF" />
          <Text style={styles.btnText}>Call 999</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.playBtn} onPress={handlePlay}>
          <Ionicons name={isPlaying ? "stop" : "play"} size={16} color="#FFF" />
          <Text style={styles.btnText}>{isPlaying ? "Stop" : "Auto-Play"}</Text>
        </TouchableOpacity>
        <View style={styles.langPill}>
          <Text style={styles.langText}>{isSwahili ? 'KE Swahili' : 'EN English'}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>ACTION STEPS</Text>
        
        {steps.map((st, i) => {
          const isActive = activeStep === i + 1;
          const instr = isSwahili ? st.instruction_sw || st.instruction : st.instruction;
          return (
            <View key={st.id || i} style={[styles.stepCard, isActive && styles.stepCardActive]}>
              <View style={styles.stepNumBox}>
                <Text style={styles.stepNum}>{st.step_number}</Text>
              </View>
              <View style={styles.stepInfo}>
                <Text style={[styles.stepInstruction, isActive && styles.stepInstructionActive]}>
                  {instr}
                </Text>
                {st.duration_label && (
                  <View style={styles.timerRow}>
                    <Ionicons name="time-outline" size={12} color={theme.colors.textSecondary} />
                    <Text style={styles.timerText}>{st.duration_label}</Text>
                  </View>
                )}
              </View>
              {st.urgency_level && (
                <View style={styles.stepUrgency}>
                  <Text style={styles.stepUrgencyText}>{st.urgency_level.toUpperCase()}</Text>
                </View>
              )}
            </View>
          );
        })}
        
        {resources && resources.length > 0 && (
          <View style={styles.resourcesBox}>
            <Text style={styles.sectionTitle}>IMPROVISED RESOURCES</Text>
            {resources.map((res, i) => (
              <View key={res.id || i} style={styles.resRow}>
                <Text style={styles.resItem}>Instead of {res.item}:</Text>
                <Text style={styles.resAlt}>Use {res.alternative}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: {
    paddingTop: 60,
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
    borderBottomLeftRadius: theme.borderRadius.xl,
    borderBottomRightRadius: theme.borderRadius.xl,
  },
  backBtn: { position: 'absolute', top: 50, left: 20, zIndex: 10 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, marginTop: 10 },
  urgencyPill: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  urgencyText: { color: '#FFF', fontSize: 10, fontFamily: theme.typography.bold },
  title: { color: '#FFF', fontSize: 24, fontFamily: theme.typography.bold, marginBottom: 4 },
  subtitle: { color: '#FFF', fontSize: 13, fontFamily: theme.typography.regular, opacity: 0.9, marginBottom: 16 },
  progressContainer: { flexDirection: 'row', alignItems: 'center' },
  progressBar: { height: 4, backgroundColor: '#FFF', borderRadius: 2 },
  progressText: { color: '#FFF', fontSize: 10, fontFamily: theme.typography.bold, marginLeft: 'auto' },
  actionBar: {
    flexDirection: 'row',
    padding: theme.spacing.md,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  callBtn: { backgroundColor: theme.colors.primary, flexDirection: 'row', paddingVertical: 8, paddingHorizontal: 16, borderRadius: theme.borderRadius.full, alignItems: 'center' },
  playBtn: { backgroundColor: theme.colors.aiPurple, flexDirection: 'row', paddingVertical: 8, paddingHorizontal: 16, borderRadius: theme.borderRadius.full, alignItems: 'center' },
  btnText: { color: '#FFF', fontSize: 12, fontFamily: theme.typography.bold, marginLeft: 6 },
  langPill: { backgroundColor: '#E0E0E0', paddingVertical: 6, paddingHorizontal: 12, borderRadius: theme.borderRadius.full },
  langText: { color: theme.colors.textSecondary, fontSize: 10, fontFamily: theme.typography.bold },
  scrollContent: { padding: theme.spacing.md, paddingBottom: 40 },
  sectionTitle: { fontSize: 12, fontFamily: theme.typography.bold, color: theme.colors.textSecondary, marginBottom: theme.spacing.sm },
  stepCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  stepCardActive: { borderColor: theme.colors.primary, borderWidth: 2 },
  stepNumBox: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#F5F5F5', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  stepNum: { color: theme.colors.textSecondary, fontSize: 12, fontFamily: theme.typography.bold },
  stepInfo: { flex: 1 },
  stepInstruction: { color: theme.colors.text, fontSize: 14, fontFamily: theme.typography.semiBold, marginBottom: 4 },
  stepInstructionActive: { color: theme.colors.primary },
  timerRow: { flexDirection: 'row', alignItems: 'center' },
  timerText: { color: theme.colors.textSecondary, fontSize: 11, fontFamily: theme.typography.regular, marginLeft: 4 },
  stepUrgency: { backgroundColor: '#FFEBEE', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, alignSelf: 'flex-start' },
  stepUrgencyText: { color: theme.colors.primary, fontSize: 9, fontFamily: theme.typography.bold },
  resourcesBox: { marginTop: theme.spacing.lg, backgroundColor: '#E3F2FD', padding: theme.spacing.md, borderRadius: theme.borderRadius.lg },
  resRow: { marginBottom: 8 },
  resItem: { color: theme.colors.textSecondary, fontSize: 12, fontFamily: theme.typography.regular },
  resAlt: { color: '#1976D2', fontSize: 13, fontFamily: theme.typography.bold },
});
