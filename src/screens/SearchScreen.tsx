import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme';
import { routeQueryOffline } from '../engine/scenarioRouter';
import { ScenarioResult } from '../types';

const POPULAR = ['CPR', 'Bleeding', 'Burn', 'Choking', 'Fracture', 'Snake bite', 'Seizure'];

export default function SearchScreen() {
  const navigation = useNavigation<any>();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ScenarioResult[]>([]);

  const handleSearch = async (text: string) => {
    setQuery(text);
    if (text.length > 2) {
      const offlineMatches = await routeQueryOffline(text);
      setResults(offlineMatches);
    } else {
      setResults([]);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search Guides</Text>
        <Text style={styles.subtitle}>Describe symptoms or browse 50+ scenarios</Text>
        
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={theme.colors.textSecondary} />
          <TextInput 
            style={styles.input}
            placeholder="e.g., 'chest pain', 'broken arm'"
            value={query}
            onChangeText={handleSearch}
          />
          <TouchableOpacity>
            <Ionicons name="mic" size={20} color={theme.colors.aiPurple} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {query.length > 2 ? (
          <View>
            <Text style={styles.sectionTitle}>SEARCH RESULTS</Text>
            {results.map(res => (
              <TouchableOpacity 
                key={res.scenario.id} 
                style={styles.resultCard}
                onPress={() => navigation.navigate('Scenario', { scenarioId: res.scenario.id })}
              >
                <View style={styles.scInfo}>
                  <Text style={styles.scTitle}>{res.scenario.title}</Text>
                  <Text style={styles.scDesc} numberOfLines={2}>{res.scenario.description}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.border} />
              </TouchableOpacity>
            ))}
            {results.length === 0 && <Text style={styles.noResults}>No exact offline matches. Try Symptom Checker.</Text>}
          </View>
        ) : (
          <View>
            <Text style={styles.sectionTitle}>POPULAR SEARCHES</Text>
            <View style={styles.pillsWrap}>
              {POPULAR.map(p => (
                <TouchableOpacity key={p} style={styles.pill} onPress={() => handleSearch(p)}>
                  <Text style={styles.pillText}>{p}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { paddingTop: 60, paddingHorizontal: theme.spacing.md, paddingBottom: 20, backgroundColor: theme.colors.surface, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  title: { fontSize: 24, fontFamily: theme.typography.bold, color: theme.colors.text, marginBottom: 4 },
  subtitle: { fontSize: 13, fontFamily: theme.typography.regular, color: theme.colors.textSecondary, marginBottom: 16 },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: theme.borderRadius.full, paddingHorizontal: 16, paddingVertical: 10, borderWidth: 1, borderColor: theme.colors.border },
  input: { flex: 1, marginLeft: 8, fontSize: 14, fontFamily: theme.typography.regular, color: theme.colors.text },
  scrollContent: { padding: theme.spacing.md },
  sectionTitle: { fontSize: 12, fontFamily: theme.typography.bold, color: theme.colors.textSecondary, marginBottom: theme.spacing.sm },
  pillsWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  pill: { backgroundColor: '#FFF', borderWidth: 1, borderColor: theme.colors.border, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6, marginRight: 8, marginBottom: 8 },
  pillText: { fontSize: 12, fontFamily: theme.typography.semiBold, color: theme.colors.text },
  resultCard: { backgroundColor: '#FFF', borderRadius: theme.borderRadius.md, padding: theme.spacing.md, marginBottom: 8, flexDirection: 'row', alignItems: 'center' },
  scInfo: { flex: 1 },
  scTitle: { fontSize: 14, fontFamily: theme.typography.bold, color: theme.colors.text, marginBottom: 4 },
  scDesc: { fontSize: 12, fontFamily: theme.typography.regular, color: theme.colors.textSecondary },
  noResults: { textAlign: 'center', color: theme.colors.textSecondary, marginTop: 20, fontFamily: theme.typography.regular }
});
