export type LetterStatus = 'locked' | 'available' | 'learning' | 'completed' | 'mastered';

export interface LetterStroke {
  id: string;
  points: { x: number; y: number }[];
  startPoint: { x: number; y: number };
  instruction?: string;
}

export interface LetterData {
  id: string;
  arabic: string;
  name: string;
  transliteration: string;
  englishName: string;
  arabicExample: string;
  exampleTransliteration: string;
  exampleTranslation: string;
  exampleImageEmoji: string;
  color: string;
  order: number;
  forms: {
    isolated: string;
    initial: string;
    medial: string;
    final: string;
  };
  harakat: {
    fatha: string;
    kasra: string;
    damma: string;
  };
  strokes?: LetterStroke[];
}

export interface LetterProgress {
  letterId: string;
  status: LetterStatus;
  learned: boolean;
  writingScore: number; // 0-100
  gamesCompleted: number;
  stars: number; // 0-3
  lastPlayedAt?: number;
}

export interface UserProgress {
  letters: Record<string, LetterProgress>;
  totalStars: number;
  streakDays: number;
  soundEnabled: boolean;
  voiceEnabled: boolean;
  lastActiveLetterId: string;
}

export type GameType = 'find_letter' | 'picture_guess' | 'matching' | 'puzzle';

export interface GameQuestion {
  id: string;
  type: GameType;
  letterId: string;
  questionText: string;
  questionAudio?: string;
  options: {
    id: string;
    text?: string;
    arabic?: string;
    emoji?: string;
    isCorrect: boolean;
  }[];
}
