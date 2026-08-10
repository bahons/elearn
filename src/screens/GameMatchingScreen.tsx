import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { RootStackScreenProps } from '../types/navigation';
import { HeaderBar } from '../components/common/HeaderBar';
import { KidButton } from '../components/common/KidButton';
import { getLetterById, INITIAL_LETTERS } from '../data/letters';
import { getQuestionsForLetter } from '../data/games';
import { colors, radius, typography } from '../theme';
import { useProgress } from '../context/ProgressContext';

export const GameMatchingScreen: React.FC<RootStackScreenProps<'GameMatching'>> = ({
  route,
  navigation,
}) => {
  const { letterId } = route.params;
  const letter = getLetterById(letterId) || INITIAL_LETTERS[0];
  const questions = getQuestionsForLetter(letter.id);
  const currentQuestion = questions[1] || questions[0];

  const { completeGame } = useProgress();
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleSelectOption = (optionId: string, correct: boolean) => {
    if (selectedOptionId !== null) return;

    setSelectedOptionId(optionId);
    setIsCorrect(correct);

    if (correct) {
      setTimeout(async () => {
        await completeGame(letter.id, 3);
        navigation.navigate('Reward', {
          letterId: letter.id,
          starsEarned: 3,
          activityType: 'game',
        });
      }, 1200);
    }
  };

  const handleTryAgain = () => {
    setSelectedOptionId(null);
    setIsCorrect(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Picture Guess"
        subtitle="Game 2 of 2"
        showBack
        onBack={() => navigation.goBack()}
      />

      <View style={styles.content}>
        {/* Question Header Card */}
        <View style={styles.questionCard}>
          <Text style={styles.arabicLetterHeader}>{letter.arabic}</Text>
          <Text style={styles.questionTitle}>
            Which picture starts with letter {letter.transliteration}?
          </Text>
        </View>

        {/* Options Grid */}
        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            let cardBg = colors.surface;
            let borderColor = colors.border;

            if (isSelected) {
              if (opt.isCorrect) {
                cardBg = '#DCFCE7';
                borderColor = colors.accentGreen;
              } else {
                cardBg = '#FEE2E2';
                borderColor = colors.error;
              }
            }

            return (
              <TouchableOpacity
                key={opt.id}
                activeOpacity={0.85}
                onPress={() => handleSelectOption(opt.id, opt.isCorrect)}
                style={[
                  styles.optionCard,
                  {
                    backgroundColor: cardBg,
                    borderColor: borderColor,
                  },
                ]}
              >
                <Text style={styles.optionEmoji}>{opt.emoji}</Text>
                <Text style={styles.optionText}>{opt.text}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Feedback Area */}
        {isCorrect !== null && (
          <View
            style={[
              styles.feedbackBox,
              isCorrect ? styles.feedbackSuccess : styles.feedbackError,
            ]}
          >
            <Text style={styles.feedbackEmoji}>{isCorrect ? '🌟' : '🤔'}</Text>
            <Text style={styles.feedbackText}>
              {isCorrect ? 'Brilliant! You mastered this letter!' : 'Not quite, try another picture!'}
            </Text>
          </View>
        )}

        {isCorrect === false && (
          <View style={styles.tryAgainContainer}>
            <KidButton
              title="Try Again 🔄"
              onPress={handleTryAgain}
              variant="primary"
              size="medium"
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
  },
  questionCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 20,
    alignItems: 'center',
    width: '100%',
    borderWidth: 2,
    borderColor: '#E0E7FF',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 24,
  },
  arabicLetterHeader: {
    fontSize: 56,
    fontWeight: typography.weight.bold,
    color: colors.primary,
    marginBottom: 6,
  },
  questionTitle: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  optionsContainer: {
    width: '100%',
    gap: 14,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: radius.lg,
    borderWidth: 3,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  optionEmoji: {
    fontSize: 44,
    marginRight: 16,
  },
  optionText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
    flex: 1,
  },
  feedbackBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: radius.md,
    marginTop: 20,
    width: '100%',
  },
  feedbackSuccess: {
    backgroundColor: '#DCFCE7',
    borderWidth: 2,
    borderColor: colors.accentGreen,
  },
  feedbackError: {
    backgroundColor: '#FEE2E2',
    borderWidth: 2,
    borderColor: colors.error,
  },
  feedbackEmoji: {
    fontSize: 28,
    marginRight: 10,
  },
  feedbackText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
    flex: 1,
  },
  tryAgainContainer: {
    width: '100%',
    marginTop: 16,
  },
});
