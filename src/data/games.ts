import { GameQuestion } from '../types';

export const GAME_QUESTIONS: Record<string, GameQuestion[]> = {
  alif: [
    {
      id: 'alif-find-1',
      type: 'find_letter',
      letterId: 'alif',
      questionText: 'Найди букву Алиф (ا)',
      options: [
        { id: 'opt-1', arabic: 'ب', isCorrect: false },
        { id: 'opt-2', arabic: 'ا', isCorrect: true },
        { id: 'opt-3', arabic: 'ت', isCorrect: false },
      ],
    },
    {
      id: 'alif-pic-1',
      type: 'picture_guess',
      letterId: 'alif',
      questionText: 'Какое слово начинается на Алиф (ا)?',
      options: [
        { id: 'opt-1', emoji: '🐰', text: 'أَرْنَب (Arnab)', isCorrect: true },
        { id: 'opt-2', emoji: '🐄', text: 'بَقَرَة (Baqarah)', isCorrect: false },
        { id: 'opt-3', emoji: '🍎', text: 'تُفَّاح (Tuffah)', isCorrect: false },
      ],
    },
  ],
  ba: [
    {
      id: 'ba-find-1',
      type: 'find_letter',
      letterId: 'ba',
      questionText: 'Найди букву Ба (ب)',
      options: [
        { id: 'opt-1', arabic: 'ت', isCorrect: false },
        { id: 'opt-2', arabic: 'ث', isCorrect: false },
        { id: 'opt-3', arabic: 'ب', isCorrect: true },
      ],
    },
    {
      id: 'ba-pic-1',
      type: 'picture_guess',
      letterId: 'ba',
      questionText: 'Какое слово начинается на Ба (ب)?',
      options: [
        { id: 'opt-1', emoji: '🦊', text: "ثَعْلَب (Tha'lab)", isCorrect: false },
        { id: 'opt-2', emoji: '🐄', text: 'بَقَرَة (Baqarah)', isCorrect: true },
        { id: 'opt-3', emoji: '🐰', text: 'أَرْنَب (Arnab)', isCorrect: false },
      ],
    },
  ],
  ta: [
    {
      id: 'ta-find-1',
      type: 'find_letter',
      letterId: 'ta',
      questionText: 'Найди букву Та (ت)',
      options: [
        { id: 'opt-1', arabic: 'ت', isCorrect: true },
        { id: 'opt-2', arabic: 'ب', isCorrect: false },
        { id: 'opt-3', arabic: 'ا', isCorrect: false },
      ],
    },
    {
      id: 'ta-pic-1',
      type: 'picture_guess',
      letterId: 'ta',
      questionText: 'Какое слово начинается на Та (ت)?',
      options: [
        { id: 'opt-1', emoji: '🐰', text: 'أَرْنَب (Arnab)', isCorrect: false },
        { id: 'opt-2', emoji: '🍎', text: 'تُفَّاح (Tuffah)', isCorrect: true },
        { id: 'opt-3', emoji: '🐄', text: 'بَقَرَة (Baqarah)', isCorrect: false },
      ],
    },
  ],
  tha: [
    {
      id: 'tha-find-1',
      type: 'find_letter',
      letterId: 'tha',
      questionText: 'Найди букву Са / Tha (ث)',
      options: [
        { id: 'opt-1', arabic: 'ب', isCorrect: false },
        { id: 'opt-2', arabic: 'ت', isCorrect: false },
        { id: 'opt-3', arabic: 'ث', isCorrect: true },
      ],
    },
    {
      id: 'tha-pic-1',
      type: 'picture_guess',
      letterId: 'tha',
      questionText: 'Какое слово начинается на Са (ث)?',
      options: [
        { id: 'opt-1', emoji: '🦊', text: "ثَعْلَب (Tha'lab)", isCorrect: true },
        { id: 'opt-2', emoji: '🍎', text: 'تُفَّاح (Tuffah)', isCorrect: false },
        { id: 'opt-3', emoji: '🐄', text: 'بَقَرَة (Baqarah)', isCorrect: false },
      ],
    },
  ],
};

export const getQuestionsForLetter = (letterId: string): GameQuestion[] => {
  return GAME_QUESTIONS[letterId] || [];
};
