import { matchScenario } from './keywordMatcher';
import { getFullScenario } from '../db/sqliteService';
import { ScenarioResult } from '../types';

export async function routeQueryOffline(query: string): Promise<ScenarioResult[]> {
  const matches = await matchScenario(query);
  
  const results: ScenarioResult[] = [];
  
  for (const match of matches) {
    const full = await getFullScenario(match.scenario.id);
    if (full) {
      results.push({ ...full, score: match.score });
    }
  }
  
  return results;
}
