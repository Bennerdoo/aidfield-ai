import { ScenarioResult, Scenario, Step, ImprovisedResource } from '../types';

export function parseGeminiResponse(rawText: string, originalQuery: string): ScenarioResult | null {
  try {
    // Sanitize markdown fences
    let cleanText = rawText.trim();
    if (cleanText.startsWith('```json')) {
      cleanText = cleanText.replace(/```json/g, '').replace(/```/g, '').trim();
    } else if (cleanText.startsWith('```')) {
      cleanText = cleanText.replace(/```/g, '').trim();
    }

    const data = JSON.parse(cleanText);

    const scenario: Scenario = {
      id: Math.floor(Math.random() * 10000) + 1000,
      category_id: 0,
      title: 'AI Analysis',
      title_sw: 'Uchambuzi wa AI',
      description: `Symptoms: ${originalQuery}`,
      description_sw: `Dalili: ${originalQuery}`,
      keywords: '',
      urgency_level: data.urgency?.toLowerCase() || 'medium',
      is_critical: data.urgency?.toLowerCase() === 'critical',
      step_count: data.steps?.length || 0,
    };

    const steps: Step[] = (data.steps || []).map((st: any, i: number) => ({
      id: Math.floor(Math.random() * 10000) + 1000,
      scenario_id: scenario.id,
      step_number: i + 1,
      instruction: st.instruction,
      instruction_sw: st.instruction, // Assume AI translated if requested
      duration_seconds: null,
      duration_label: st.duration_label || null,
      urgency_level: null
    }));

    const resources: ImprovisedResource[] = (data.improvised_resources || []).map((res: any, i: number) => ({
      id: Math.floor(Math.random() * 10000) + 1000,
      scenario_id: scenario.id,
      item: res.item,
      alternative: res.alternative
    }));

    return { scenario, steps, resources };
  } catch (err) {
    console.error("Failed to parse Gemini response:", err);
    return null;
  }
}
