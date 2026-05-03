import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { theme } from '../theme';
import AppHeader from '../components/AppHeader';
import { getCategories, getCriticalScenarios } from '../db/sqliteService';
import { Category, Scenario } from '../types';

type HomeScreenNavigationProp = StackNavigationProp<any, 'HomeMain'>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [categories, setCategories] = useState<Category[]>([]);
  const [criticalScenarios, setCriticalScenarios] = useState<Scenario[]>([]);

  useEffect(() => {
    async function loadData() {
      const cats = await getCategories();
      const crits = await getCriticalScenarios();
      setCategories(cats);
      setCriticalScenarios(crits);
    }
    loadData();
  }, []);

  const handleEmergencyDial = () => {
    Alert.alert('Emergency Dial', 'Call emergency services: 999 or 112');
  };

  return (
    <View style={styles.container}>
      <AppHeader />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Emergency Card */}
        <View style={styles.emergencyCard}>
          <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
            <Text style={styles.emergencyTitle}>Life-Threatening Emergency?</Text>
            <Ionicons name="alert-circle" size={24} color="#FFF" />
          </View>
          <Text style={styles.emergencyText}>For immediate danger: unconscious, not breathing, severe bleeding</Text>
          <TouchableOpacity style={styles.dialButton} onPress={handleEmergencyDial}>
            <Ionicons name="call" size={16} color={theme.colors.primary} />
            <Text style={styles.dialButtonText}>Emergency Dial</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>
        <View style={styles.quickActionsGrid}>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('SymptomChecker')}>
            <View style={[styles.iconBox, { backgroundColor: theme.colors.aiPurple }]}>
              <Ionicons name="pulse" size={24} color="#FFF" />
            </View>
            <Text style={styles.actionTitle}>Symptom Checker</Text>
            <Text style={styles.actionSub}>AI-powered analysis</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('Search', { screen: 'SearchMain' })}>
            <View style={[styles.iconBox, { backgroundColor: '#1976D2' }]}>
              <Ionicons name="search" size={24} color="#FFF" />
            </View>
            <Text style={styles.actionTitle}>Search Guide</Text>
            <Text style={styles.actionSub}>50 offline scenarios</Text>
          </TouchableOpacity>
        </View>

        {/* Critical Emergencies */}
        <Text style={styles.sectionTitle}>CRITICAL EMERGENCIES</Text>
        <View style={styles.listContainer}>
          {criticalScenarios.map(sc => (
            <TouchableOpacity 
              key={sc.id} 
              style={styles.scenarioRow}
              onPress={() => navigation.navigate('Scenario', { scenarioId: sc.id })}
            >
              <View style={[styles.scenarioIconBox, { backgroundColor: theme.colors.primary, marginRight: 12 }]}>
                <Ionicons name="warning" size={20} color="#FFF" />
              </View>
              <View style={styles.scenarioInfo}>
                <Text style={styles.scenarioTitle}>{sc.title}</Text>
                <Text style={styles.scenarioDesc} numberOfLines={1}>{sc.description}</Text>
              </View>
              <View style={styles.criticalBadge}>
                <Text style={styles.criticalBadgeText}>CRITICAL</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.border} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Browse Categories */}
        <Text style={styles.sectionTitle}>BROWSE ALL CATEGORIES</Text>
        <View style={styles.categoryGrid}>
          {categories.map(cat => (
            <TouchableOpacity 
              key={cat.id} 
              style={[styles.categoryTile, { backgroundColor: cat.color }]}
              onPress={() => navigation.navigate('Category', { categoryId: cat.id })}
            >
              <Ionicons name={cat.icon as any} size={32} color="#FFF" />
              <Text style={styles.categoryName}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  scrollContent: { padding: theme.spacing.md, paddingBottom: 40 },
  emergencyCard: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  emergencyTitle: { color: '#FFF', fontSize: 18, fontFamily: theme.typography.bold, marginBottom: 8, width: '80%' },
  emergencyText: { color: '#FFF', fontSize: 13, fontFamily: theme.typography.regular, opacity: 0.9, marginBottom: 16 },
  dialButton: {
    backgroundColor: '#FFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: theme.borderRadius.full,
    alignSelf: 'flex-start',
  },
  dialButtonText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.bold,
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: theme.typography.bold,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
    marginTop: theme.spacing.md,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
  },
  actionCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginHorizontal: 4,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, shadowOffset: {width: 0, height: 2}
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionTitle: { fontSize: 14, fontFamily: theme.typography.bold, color: theme.colors.text, textAlign: 'center' },
  actionSub: { fontSize: 11, fontFamily: theme.typography.regular, color: theme.colors.textSecondary, textAlign: 'center' },
  listContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
  },
  scenarioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  scenarioIconBox: {
    width: 36, height: 36, borderRadius: 8, justifyContent: 'center', alignItems: 'center'
  },
  scenarioInfo: { flex: 1 },
  scenarioTitle: { fontSize: 14, fontFamily: theme.typography.bold, color: theme.colors.text },
  scenarioDesc: { fontSize: 12, fontFamily: theme.typography.regular, color: theme.colors.textSecondary },
  criticalBadge: {
    backgroundColor: '#FFEBEE',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
  },
  criticalBadgeText: { fontSize: 9, fontFamily: theme.typography.bold, color: theme.colors.primary },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryTile: {
    width: '31%',
    aspectRatio: 1,
    borderRadius: theme.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
    padding: theme.spacing.xs,
  },
  categoryName: {
    color: '#FFF',
    fontSize: 11,
    fontFamily: theme.typography.bold,
    marginTop: 8,
    textAlign: 'center',
  }
});
