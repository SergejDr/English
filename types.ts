export interface VocabularyItem {
  id: number;
  word: string; // English
  transcription: string;
  definition: string;
  translation: string; // Lithuanian
  sentenceEn: string;
  sentenceLt: string;
}

export enum LearningMode {
  EN_TO_LT = 'EN_TO_LT',
  LT_TO_EN = 'LT_TO_EN'
}

export type AppState = 'HOME' | 'QUIZ';