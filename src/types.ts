export interface PecsCard {
  id: string;
  label: string;
  category: 'rotina' | 'comunicacao' | 'sentimentos' | 'alimentos';
  imageUrl: string;
  soundText: string;
}

export interface Activity {
  id: string;
  title: string;
  category: 'tonus' | 'fina' | 'ampla' | 'sensorial';
  description: string;
  materials: string[];
  steps: string[];
  benefits: string;
  duration: string;
}

export interface PeiGoal {
  id: string;
  category: string;
  adaptation: string;
  selected: boolean;
}
