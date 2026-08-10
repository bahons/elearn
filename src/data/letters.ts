import { LetterData } from '../types';

export const INITIAL_LETTERS: LetterData[] = [
  {
    id: 'alif',
    arabic: 'ا',
    name: 'أَلِف',
    transliteration: 'Alif',
    englishName: 'Alif',
    arabicExample: 'أَرْنَب',
    exampleTransliteration: 'Arnab',
    exampleTranslation: 'Rabbit (Кролик)',
    exampleImageEmoji: '🐰',
    color: '#3B82F6', // Blue
    order: 1,
    forms: {
      isolated: 'ا',
      initial: 'ا',
      medial: 'ـا',
      final: 'ـا',
    },
    harakat: {
      fatha: 'أَ',
      kasra: 'إِ',
      damma: 'أُ',
    },
    strokes: [
      {
        id: 'stroke-1',
        startPoint: { x: 150, y: 50 },
        points: [
          { x: 150, y: 50 },
          { x: 150, y: 100 },
          { x: 150, y: 150 },
          { x: 150, y: 200 },
          { x: 150, y: 250 },
        ],
        instruction: 'Draw straight down from top to bottom',
      },
    ],
  },
  {
    id: 'ba',
    arabic: 'ب',
    name: 'بَاء',
    transliteration: 'Ba',
    englishName: 'Ba',
    arabicExample: 'بَقَرَة',
    exampleTransliteration: 'Baqarah',
    exampleTranslation: 'Cow (Корова)',
    exampleImageEmoji: '🐄',
    color: '#10B981', // Green
    order: 2,
    forms: {
      isolated: 'ب',
      initial: 'بـ',
      medial: 'ـبـ',
      final: 'ـب',
    },
    harakat: {
      fatha: 'بَ',
      kasra: 'بِ',
      damma: 'بُ',
    },
    strokes: [
      {
        id: 'stroke-1',
        startPoint: { x: 230, y: 130 },
        points: [
          { x: 230, y: 130 },
          { x: 230, y: 180 },
          { x: 190, y: 210 },
          { x: 110, y: 210 },
          { x: 70, y: 180 },
          { x: 70, y: 130 },
        ],
        instruction: 'Trace the curve from right to left',
      },
      {
        id: 'stroke-2',
        startPoint: { x: 150, y: 250 },
        points: [
          { x: 150, y: 250 },
        ],
        instruction: 'Place a dot below',
      },
    ],
  },
  {
    id: 'ta',
    arabic: 'ت',
    name: 'تَاء',
    transliteration: 'Ta',
    englishName: 'Ta',
    arabicExample: 'تُفَّاح',
    exampleTransliteration: 'Tuffah',
    exampleTranslation: 'Apple (Яблоко)',
    exampleImageEmoji: '🍎',
    color: '#EC4899', // Pink
    order: 3,
    forms: {
      isolated: 'ت',
      initial: 'تـ',
      medial: 'ـتـ',
      final: 'ـت',
    },
    harakat: {
      fatha: 'تَ',
      kasra: 'تِ',
      damma: 'تُ',
    },
    strokes: [
      {
        id: 'stroke-1',
        startPoint: { x: 230, y: 140 },
        points: [
          { x: 230, y: 140 },
          { x: 230, y: 190 },
          { x: 190, y: 220 },
          { x: 110, y: 220 },
          { x: 70, y: 190 },
          { x: 70, y: 140 },
        ],
        instruction: 'Trace the curve from right to left',
      },
      {
        id: 'stroke-2',
        startPoint: { x: 135, y: 110 },
        points: [
          { x: 135, y: 110 },
        ],
        instruction: 'First dot above',
      },
      {
        id: 'stroke-3',
        startPoint: { x: 165, y: 110 },
        points: [
          { x: 165, y: 110 },
        ],
        instruction: 'Second dot above',
      },
    ],
  },
  {
    id: 'tha',
    arabic: 'ث',
    name: 'ثَاء',
    transliteration: 'Tha',
    englishName: 'Tha',
    arabicExample: 'ثَعْلَب',
    exampleTransliteration: "Tha'lab",
    exampleTranslation: 'Fox (Лиса)',
    exampleImageEmoji: '🦊',
    color: '#F59E0B', // Amber
    order: 4,
    forms: {
      isolated: 'ث',
      initial: 'ثـ',
      medial: 'ـثـ',
      final: 'ـث',
    },
    harakat: {
      fatha: 'ثَ',
      kasra: 'ثِ',
      damma: 'ثُ',
    },
    strokes: [
      {
        id: 'stroke-1',
        startPoint: { x: 230, y: 150 },
        points: [
          { x: 230, y: 150 },
          { x: 230, y: 200 },
          { x: 190, y: 230 },
          { x: 110, y: 230 },
          { x: 70, y: 200 },
          { x: 70, y: 150 },
        ],
        instruction: 'Trace the boat curve',
      },
      {
        id: 'stroke-2',
        startPoint: { x: 150, y: 90 },
        points: [{ x: 150, y: 90 }],
        instruction: 'Top dot',
      },
      {
        id: 'stroke-3',
        startPoint: { x: 135, y: 115 },
        points: [{ x: 135, y: 115 }],
        instruction: 'Left dot',
      },
      {
        id: 'stroke-4',
        startPoint: { x: 165, y: 115 },
        points: [{ x: 165, y: 115 }],
        instruction: 'Right dot',
      },
    ],
  },
];

export const getLetterById = (id: string): LetterData | undefined => {
  return INITIAL_LETTERS.find((l) => l.id === id);
};

export const getNextLetter = (currentId: string): LetterData | undefined => {
  const currentIndex = INITIAL_LETTERS.findIndex((l) => l.id === currentId);
  if (currentIndex >= 0 && currentIndex < INITIAL_LETTERS.length - 1) {
    return INITIAL_LETTERS[currentIndex + 1];
  }
  return undefined;
};
