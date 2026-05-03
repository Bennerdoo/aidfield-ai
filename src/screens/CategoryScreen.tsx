import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { theme } from '../theme';
import { getScenariosByCategory, getCategories } from '../db/sqliteService';
import { Scenario, Category } from '../types';

export default function CategoryScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { categoryId } = route.params || {};
  
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (categoryId) {
        const scs = await getScenariosByCategory(categoryId);
        setScenarios(scs);
        const cats = await getCategories();
        setCategory(cats.find(c => c.id === categoryId) || null);
      }
      setLoading(false);
    }
    load();
  }, [categoryId]);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color={theme.colors.primary} /></View>;

  return (
    <View style={styles.container}>
      <View style={[styles.header, { backgroundColor: category?.color || theme.colors.primary }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Ionicons name={category?.icon as any || "medical"} size={40} color="#FFF" />
        <Text style={styles.headerTitle}>{category?.name}</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {scenarios.map(sc => (
          <TouchableOpacity 
            key={sc.id} 
            style={styles.scenarioCard}
            onPress={() => navigation.navigate('Scenario', { scenarioId: sc.id })}
          >
            <View style={styles.scInfo}>
              <Text style={styles.scTitle}>{sc.title}</Text>
              <Text style={styles.scDesc} numberOfLines={2}>{sc.description}</Text>
              <View style={styles.scMeta}>
                <Ionicons name="list" size={14} color={theme.colors.textSecondary} />
                <Text style={styles.scMetaText}>{sc.step_count} steps</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.border} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { paddingTop: 60, paddingBottom: 20, alignItems: 'center', borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  backBtn: { position: 'absolute', top: 50, left: 20, zIndex: 10 },
  headerTitle: { color: '#FFF', fontSize: 20, fontFamily: theme.typography.bold, marginTop: 8 },
  scrollContent: { padding: theme.spacing.md },
  scenarioCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 2, shadowOffset: {width:0, height:1}
  },
  scInfo: { flex: 1, paddingRight: 10 },
  scTitle: { color: theme.colors.text, fontSize: 16, fontFamily: theme.typography.bold, marginBottom: 4 },
  scDesc: { color: theme.colors.textSecondary, fontSize: 13, fontFamily: theme.typography.regular, marginBottom: 8 },
  scMeta: { flexDirection: 'row', alignItems: 'center' },
  scMetaText: { color: theme.colors.textSecondary, fontSize: 11, fontFamily: theme.typography.regular, marginLeft: 4 },
});
