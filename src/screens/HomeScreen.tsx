import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { RootStackScreenProps } from '../types/navigation';
import { colors, radius, typography, spacing } from '../theme';
import { useProgress } from '../context/ProgressContext';
import { KidButton } from '../components/common/KidButton';
import { StarBadge } from '../components/common/StarBadge';
import { getLetterById, INITIAL_LETTERS } from '../data/letters';

export const HomeScreen: React.FC<RootStackScreenProps<'Home'>> = ({ navigation }) => {
  const { progress } = useProgress();

  // Find current available or in-progress letter
  const currentLetterId = progress.lastActiveLetterId || 'alif';
  const currentLetter = getLetterById(currentLetterId) || INITIAL_LETTERS[0];

  const handleContinue = () => {
    navigation.navigate('LetterLearn', { letterId: currentLetter.id });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.userSection}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarEmoji}>👦</Text>
            </View>
            <View>
              <Text style={styles.greetingText}>مَرْحَبًا!</Text>
              <Text style={styles.userName}>Little Learner</Text>
            </View>
          </View>

          <View style={styles.topRightSection}>
            <StarBadge count={progress.totalStars} />
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigation.navigate('ParentZone')}
              style={styles.parentButton}
            >
              <Text style={styles.parentIcon}>⚙️</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Hero Character Card & Big Continue */}
        <View style={styles.heroCard}>
          <View style={styles.characterBadge}>
            <Text style={styles.characterEmoji}>🐰</Text>
          </View>

          <Text style={styles.heroTitle}>Let's Learn Arabic!</Text>
          <Text style={styles.heroSubtitle}>
            Next up: Letter {currentLetter.transliteration} ({currentLetter.arabic})
          </Text>

          <KidButton
            title="▶  CONTINUE"
            onPress={handleContinue}
            variant="warning"
            size="large"
            style={styles.continueButton}
          />
        </View>

        {/* Navigation Modules */}
        <Text style={styles.sectionHeading}>Activities</Text>

        <View style={styles.grid}>
          {/* Letter Map */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('LetterMap')}
            style={[styles.moduleCard, { backgroundColor: '#EEF2FF', borderColor: '#C7D2FE' }]}
          >
            <View style={[styles.moduleIconBadge, { backgroundColor: colors.primary }]}>
              <Text style={styles.moduleIcon}>🗺️</Text>
            </View>
            <Text style={styles.moduleTitle}>Letter Map</Text>
            <Text style={styles.moduleSubtitle}>All 28 Hijaiyah</Text>
          </TouchableOpacity>

          {/* Letter Learn */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('LetterLearn', { letterId: currentLetter.id })}
            style={[styles.moduleCard, { backgroundColor: '#ECFDF5', borderColor: '#A7F3D0' }]}
          >
            <View style={[styles.moduleIconBadge, { backgroundColor: colors.accentGreen }]}>
              <Text style={styles.moduleIcon}>📚</Text>
            </View>
            <Text style={styles.moduleTitle}>Learn</Text>
            <Text style={styles.moduleSubtitle}>Sounds & Words</Text>
          </TouchableOpacity>

          {/* Writing */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('LetterWriting', { letterId: currentLetter.id })}
            style={[styles.moduleCard, { backgroundColor: '#FDF2F8', borderColor: '#FBCFE8' }]}
          >
            <View style={[styles.moduleIconBadge, { backgroundColor: colors.secondary }]}>
              <Text style={styles.moduleIcon}>✏️</Text>
            </View>
            <Text style={styles.moduleTitle}>Writing</Text>
            <Text style={styles.moduleSubtitle}>Trace Strokes</Text>
          </TouchableOpacity>

          {/* Mini Games */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate('GameFindLetter', { letterId: currentLetter.id })}
            style={[styles.moduleCard, { backgroundColor: '#FFFBEB', borderColor: '#FDE68A' }]}
          >
            <View style={[styles.moduleIconBadge, { backgroundColor: colors.accentOrange }]}>
              <Text style={styles.moduleIcon}>🎮</Text>
            </View>
            <Text style={styles.moduleTitle}>Games</Text>
            <Text style={styles.moduleSubtitle}>Puzzles & Quiz</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#93C5FD',
  },
  avatarEmoji: {
    fontSize: 26,
  },
  greetingText: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.bold,
    color: colors.primary,
  },
  userName: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.heavy,
    color: colors.textPrimary,
  },
  topRightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  parentButton: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  parentIcon: {
    fontSize: 18,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 24,
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
    borderWidth: 2,
    borderColor: '#E0E7FF',
    marginBottom: 24,
  },
  characterBadge: {
    width: 90,
    height: 90,
    borderRadius: radius.full,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.accentYellow,
    marginBottom: 12,
  },
  characterEmoji: {
    fontSize: 50,
  },
  heroTitle: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.heavy,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    marginBottom: 20,
    textAlign: 'center',
  },
  continueButton: {
    width: '100%',
  },
  sectionHeading: {
    fontSize: typography.size.lg,
    fontWeight: typography.weight.heavy,
    color: colors.textPrimary,
    marginBottom: 14,
    marginLeft: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  moduleCard: {
    width: '48%',
    borderRadius: radius.lg,
    padding: 16,
    borderWidth: 2,
    marginBottom: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  moduleIconBadge: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  moduleIcon: {
    fontSize: 22,
  },
  moduleTitle: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  moduleSubtitle: {
    fontSize: typography.size.xs,
    color: colors.textSecondary,
  },
});
