import { Scenario } from '../types';
import { getAllScenarios } from '../db/sqliteService';

function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/[^\w\s]/gi, '')
    .split(/\s+/)
    .filter(word => word.length > 2); // basic stopword filter
}

export async function matchScenario(query: string): Promise<{ scenario: Scenario; score: number }[]> {
  const tokens = tokenize(query);
  const scenarios = await getAllScenarios();
  
  const results = scenarios.map(scenario => {
    let score = 0;
    const titleTokens = tokenize(scenario.title);
    const keywords = tokenize(scenario.keywords);
    const descriptionTokens = tokenize(scenario.description);
    
    for (const token of tokens) {
      if (titleTokens.includes(token)) score += 3;
      if (keywords.includes(token)) score += 2;
      if (descriptionTokens.includes(token)) score += 1;
    }
    
    if (scenario.urgency_level === 'critical') {
      score *= 1.5; // Boost critical scenarios
    }
    
    return { scenario, score };
  });

  return results
    .filter(r => r.score >= 2) // Threshold
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}
