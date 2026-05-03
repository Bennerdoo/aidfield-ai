export interface DecisionNode {
  id: string;
  question: string;
  question_sw: string;
  yesNodeId?: string;
  noNodeId?: string;
  scenarioId?: number; // Leaf node resolving to a scenario
}

// Basic decision tree for symptom checker fallback
export const decisionTree: Record<string, DecisionNode> = {
  root: {
    id: 'root',
    question: 'Is the person breathing?',
    question_sw: 'Je, mtu huyu anapumua?',
    yesNodeId: 'node_bleeding',
    noNodeId: 'node_cpr'
  },
  node_cpr: {
    id: 'node_cpr',
    question: 'Cardiac Arrest / CPR required immediately',
    question_sw: 'Moyo umesimama / CPR inahitajika mara moja',
    scenarioId: 1
  },
  node_bleeding: {
    id: 'node_bleeding',
    question: 'Is there heavy bleeding?',
    question_sw: 'Je, kuna kuvuja damu sana?',
    yesNodeId: 'node_severe_bleeding',
    noNodeId: 'node_conscious'
  },
  node_severe_bleeding: {
    id: 'node_severe_bleeding',
    question: 'Severe Bleeding protocol',
    question_sw: 'Kuvuja Damu Sana',
    scenarioId: 2
  },
  node_conscious: {
    id: 'node_conscious',
    question: 'Is the person conscious?',
    question_sw: 'Je, mtu huyu anajitambua?',
    yesNodeId: 'node_choking',
    noNodeId: 'node_unconscious'
  },
  node_unconscious: {
    id: 'node_unconscious',
    question: 'Unconscious person protocol',
    question_sw: 'Mtu asiyejitambua',
    scenarioId: 1 // Default to CPR assessment if unconscious
  },
  node_choking: {
    id: 'node_choking',
    question: 'Are they choking (cannot speak/breathe)?',
    question_sw: 'Je, wanapaliwa (hawawezi kuongea/kupumua)?',
    yesNodeId: 'node_choking_protocol',
    noNodeId: 'node_general'
  },
  node_choking_protocol: {
    id: 'node_choking_protocol',
    question: 'Choking protocol',
    question_sw: 'Itifaki ya Kupaliwa',
    scenarioId: 3
  },
  node_general: {
    id: 'node_general',
    question: 'Please use search for specific symptoms.',
    question_sw: 'Tafadhali tumia utafutaji kwa dalili maalum.',
  }
};
