import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Animated } from 'react-native';
import { RootStackScreenProps } from '../types/navigation';
import { KidButton } from '../components/common/KidButton';
import { getLetterById, getNextLetter, INITIAL_LETTERS } from '../data/letters';
import { colors, radius, typography } from '../theme';

export const RewardScreen: React.FC<RootStackScreenProps<'Reward'>> = ({
  route,
  navigation,
}) => {
  const { letterId, starsEarned, activityType } = route.params;
  const letter = getLetterById(letterId) || INITIAL_LETTERS[0];
  const nextLetter = getNextLetter(letterId);

  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, [scaleAnim]);

  const handleNextLetter = () => {
    if (nextLetter) {
      navigation.replace('LetterLearn', { letterId: nextLetter.id });
    } else {
      navigation.navigate('LetterMap');
    }
  };

  const handleGoHome = () => {
    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Floating Confetti / Star Decor */}
        <View style={styles.decorContainer}>
          <Text style={[styles.decorItem, { top: 20, left: 30 }]}>✨</Text>
          <Text style={[styles.decorItem, { top: 50, right: 40 }]}>🎉</Text>
          <Text style={[styles.decorItem, { top: 120, left: 60 }]}>🎈</Text>
          <Text style={[styles.decorItem, { top: 100, right: 80 }]}>⭐</Text>
        </View>

        <Animated.View
          style={[
            styles.trophyCard,
            {
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <Text style={styles.trophyEmoji}>🏆</Text>
          <Text style={styles.title}>Amazing Job!</Text>
          <Text style={styles.arabicCelebration}>مُمْتَازٌ!</Text>
          <Text style={styles.subtitle}>
            You completed {letter.transliteration} ({letter.arabic})!
          </Text>

          {/* Stars Earned */}
          <View style={styles.starsRow}>
            {[1, 2, 3].map((starIndex) => (
              <Text
                key={starIndex}
                style={[
                  styles.starEmoji,
                  starIndex <= starsEarned ? styles.starActive : styles.starInactive,
                ]}
              >
                ⭐
              </Text>
            ))}
          </View>

          <View style={styles.starEarnedBadge}>
            <Text style={styles.starEarnedText}>+{starsEarned * 10} Stars Earned!</Text>
          </View>
        </Animated.View>

        {/* Action Controls */}
        <View style={styles.buttonsContainer}>
          {nextLetter && (
            <KidButton
              title={`Next Letter: ${nextLetter.transliteration} (${nextLetter.arabic}) →`}
              onPress={handleNextLetter}
              variant="success"
              size="large"
              style={styles.button}
            />
          )}

          <KidButton
            title="🗺️ Back to Map"
            onPress={() => navigation.navigate('LetterMap')}
            variant="purple"
            size="medium"
            style={styles.button}
          />

          <KidButton
            title="🏠 Home"
            onPress={handleGoHome}
            variant="primary"
            size="medium"
            style={styles.button}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#EEF2FF',
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  decorContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  decorItem: {
    position: 'absolute',
    fontSize: 32,
  },
  trophyCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 24,
    alignItems: 'center',
    width: '100%',
    borderWidth: 3,
    borderColor: '#FEF08A',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
    marginBottom: 28,
  },
  trophyEmoji: {
    fontSize: 72,
    marginBottom: 10,
  },
  title: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.heavy,
    color: colors.textPrimary,
  },
  arabicCelebration: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    color: colors.primary,
    marginTop: 4,
  },
  subtitle: {
    fontSize: typography.size.md,
    color: colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  starsRow: {
    flexDirection: 'row',
    marginVertical: 16,
  },
  starEmoji: {
    fontSize: 40,
    marginHorizontal: 4,
  },
  starActive: {
    opacity: 1,
  },
  starInactive: {
    opacity: 0.2,
  },
  starEarnedBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.accentYellow,
  },
  starEarnedText: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.heavy,
    color: '#B45309',
  },
  buttonsContainer: {
    width: '100%',
  },
  button: {
    marginBottom: 12,
  },
});
