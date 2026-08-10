import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProgress, LetterProgress } from '../types';
import { INITIAL_LETTERS } from '../data/letters';

const STORAGE_KEY = '@elearn_user_progress_v1';

export const createInitialProgress = (): UserProgress => {
  const letters: Record<string, LetterProgress> = {};

  INITIAL_LETTERS.forEach((letter, index) => {
    letters[letter.id] = {
      letterId: letter.id,
      status: index === 0 ? 'available' : 'locked',
      learned: false,
      writingScore: 0,
      gamesCompleted: 0,
      stars: 0,
    };
  });

  return {
    letters,
    totalStars: 0,
    streakDays: 1,
    soundEnabled: true,
    voiceEnabled: true,
    lastActiveLetterId: 'alif',
  };
};

export const loadUserProgress = async (): Promise<UserProgress> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      // Merge with initial letters in case new letters were added
      const initial = createInitialProgress();
      return {
        ...initial,
        ...parsed,
        letters: {
          ...initial.letters,
          ...(parsed.letters || {}),
        },
      };
    }
  } catch (error) {
    console.error('Failed to load user progress from AsyncStorage:', error);
  }
  return createInitialProgress();
};

export const saveUserProgress = async (progress: UserProgress): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Failed to save user progress:', error);
  }
};

export const resetUserProgress = async (): Promise<UserProgress> => {
  const initial = createInitialProgress();
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to reset user progress:', error);
  }
  return initial;
};
