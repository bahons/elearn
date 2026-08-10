import React, { createContext, useContext, useEffect, useState } from 'react';
import { UserProgress, LetterStatus } from '../types';
import { loadUserProgress, saveUserProgress, resetUserProgress, createInitialProgress } from '../storage/progressStorage';
import { INITIAL_LETTERS, getNextLetter } from '../data/letters';

interface ProgressContextValue {
  progress: UserProgress;
  isLoading: boolean;
  completeLetterLearning: (letterId: string) => Promise<void>;
  saveWritingScore: (letterId: string, score: number, starsEarned: number) => Promise<void>;
  completeGame: (letterId: string, starsEarned: number) => Promise<void>;
  toggleSound: () => Promise<void>;
  toggleVoice: () => Promise<void>;
  resetProgress: () => Promise<void>;
  getLetterStatus: (letterId: string) => LetterStatus;
  getLetterStars: (letterId: string) => number;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(createInitialProgress());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUserProgress().then((data) => {
      setProgress(data);
      setIsLoading(false);
    });
  }, []);

  const updateAndSave = async (updater: (prev: UserProgress) => UserProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      saveUserProgress(next);
      return next;
    });
  };

  const getLetterStatus = (letterId: string): LetterStatus => {
    return progress.letters[letterId]?.status || 'locked';
  };

  const getLetterStars = (letterId: string): number => {
    return progress.letters[letterId]?.stars || 0;
  };

  const completeLetterLearning = async (letterId: string) => {
    await updateAndSave((prev) => {
      const current = prev.letters[letterId] || {
        letterId,
        status: 'available',
        learned: false,
        writingScore: 0,
        gamesCompleted: 0,
        stars: 0,
      };

      const newLetters = {
        ...prev.letters,
        [letterId]: {
          ...current,
          learned: true,
          status: current.status === 'locked' ? 'available' : current.status,
        },
      };

      return {
        ...prev,
        letters: newLetters,
        lastActiveLetterId: letterId,
      };
    });
  };

  const saveWritingScore = async (letterId: string, score: number, starsEarned: number) => {
    await updateAndSave((prev) => {
      const current = prev.letters[letterId];
      const prevStars = current?.stars || 0;
      const starsToAdd = Math.max(0, starsEarned - prevStars);

      const newLetters = {
        ...prev.letters,
        [letterId]: {
          ...current,
          writingScore: Math.max(current?.writingScore || 0, score),
          stars: Math.max(prevStars, starsEarned),
        },
      };

      return {
        ...prev,
        totalStars: prev.totalStars + starsToAdd,
        letters: newLetters,
      };
    });
  };

  const completeGame = async (letterId: string, starsEarned: number) => {
    await updateAndSave((prev) => {
      const current = prev.letters[letterId];
      const prevStars = current?.stars || 0;
      const newStars = Math.min(3, Math.max(prevStars, current?.stars || 0, starsEarned));
      const addedStars = Math.max(0, starsEarned);

      // Unlock next letter if this letter completed
      const nextLetter = getNextLetter(letterId);
      const newLetters = { ...prev.letters };

      newLetters[letterId] = {
        ...current,
        status: 'completed',
        gamesCompleted: (current?.gamesCompleted || 0) + 1,
        stars: newStars,
      };

      if (nextLetter && newLetters[nextLetter.id]?.status === 'locked') {
        newLetters[nextLetter.id] = {
          ...newLetters[nextLetter.id],
          status: 'available',
        };
      }

      return {
        ...prev,
        totalStars: prev.totalStars + addedStars,
        letters: newLetters,
      };
    });
  };

  const toggleSound = async () => {
    await updateAndSave((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  };

  const toggleVoice = async () => {
    await updateAndSave((prev) => ({
      ...prev,
      voiceEnabled: !prev.voiceEnabled,
    }));
  };

  const resetProgress = async () => {
    const initial = await resetUserProgress();
    setProgress(initial);
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        isLoading,
        completeLetterLearning,
        saveWritingScore,
        completeGame,
        toggleSound,
        toggleVoice,
        resetProgress,
        getLetterStatus,
        getLetterStars,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = (): ProgressContextValue => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
