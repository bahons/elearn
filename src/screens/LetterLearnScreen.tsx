import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { RootStackScreenProps } from '../types/navigation';
import { HeaderBar } from '../components/common/HeaderBar';
import { KidButton } from '../components/common/KidButton';
import { getLetterById, INITIAL_LETTERS } from '../data/letters';
import { colors, radius, typography } from '../theme';
import { useProgress } from '../context/ProgressContext';

export const LetterLearnScreen: React.FC<RootStackScreenProps<'LetterLearn'>> = ({
  route,
  navigation,
}) => {
  const { letterId } = route.params;
  const letter = getLetterById(letterId) || INITIAL_LETTERS[0];
  const { completeLetterLearning } = useProgress();

  const [activeHarakat, setActiveHarakat] = useState<'none' | 'fatha' | 'kasra' | 'damma'>('none');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const getDisplayLetter = () => {
    switch (activeHarakat) {
      case 'fatha':
        return letter.harakat.fatha;
      case 'kasra':
        return letter.harakat.kasra;
      case 'damma':
        return letter.harakat.damma;
      default:
        return letter.arabic;
    }
  };

  const handlePlayAudio = () => {
    setIsPlayingAudio(true);
    setTimeout(() => {
      setIsPlayingAudio(false);
    }, 1000);
  };

  const handleNextToWriting = async () => {
    await completeLetterLearning(letter.id);
    navigation.navigate('LetterWriting', { letterId: letter.id });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title={letter.englishName}
        subtitle={`حرف ${letter.name}`}
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Letter Showcase Card */}
        <View style={[styles.letterHeroCard, { borderColor: letter.color }]}>
          <Text style={[styles.arabicHeroText, { color: letter.color }]}>
            {getDisplayLetter()}
          </Text>

          <Text style={styles.transliterationText}>
            {letter.transliteration} ({letter.name})
          </Text>

          {/* Audio Pronunciation Button */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handlePlayAudio}
            style={[
              styles.audioButton,
              isPlayingAudio && styles.audioButtonPlaying,
            ]}
          >
            <Text style={styles.audioIcon}>🔊</Text>
            <Text style={styles.audioLabel}>
              {isPlayingAudio ? 'Playing...' : 'Listen Pronunciation'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Harakat Selector Tabs */}
        <Text style={styles.sectionTitle}>Harakat (Vowels)</Text>
        <View style={styles.harakatRow}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setActiveHarakat('none')}
            style={[
              styles.harakatTab,
              activeHarakat === 'none' && styles.harakatTabActive,
            ]}
          >
            <Text style={styles.harakatTabArabic}>{letter.arabic}</Text>
            <Text style={styles.harakatTabLabel}>Base</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setActiveHarakat('fatha')}
            style={[
              styles.harakatTab,
              activeHarakat === 'fatha' && styles.harakatTabActive,
            ]}
          >
            <Text style={styles.harakatTabArabic}>{letter.harakat.fatha}</Text>
            <Text style={styles.harakatTabLabel}>Fat-hah (a)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setActiveHarakat('kasra')}
            style={[
              styles.harakatTab,
              activeHarakat === 'kasra' && styles.harakatTabActive,
            ]}
          >
            <Text style={styles.harakatTabArabic}>{letter.harakat.kasra}</Text>
            <Text style={styles.harakatTabLabel}>Kasrah (i)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setActiveHarakat('damma')}
            style={[
              styles.harakatTab,
              activeHarakat === 'damma' && styles.harakatTabActive,
            ]}
          >
            <Text style={styles.harakatTabArabic}>{letter.harakat.damma}</Text>
            <Text style={styles.harakatTabLabel}>Dammah (u)</Text>
          </TouchableOpacity>
        </View>

        {/* Example Word & Animal Card */}
        <Text style={styles.sectionTitle}>Example Word</Text>
        <View style={styles.exampleCard}>
          <View style={styles.exampleEmojiContainer}>
            <Text style={styles.exampleEmoji}>{letter.exampleImageEmoji}</Text>
          </View>
          <View style={styles.exampleInfo}>
            <Text style={styles.exampleArabic}>{letter.arabicExample}</Text>
            <Text style={styles.exampleTransliteration}>
              {letter.exampleTransliteration}
            </Text>
            <Text style={styles.exampleTranslation}>
              {letter.exampleTranslation}
            </Text>
          </View>
        </View>

        {/* Action Button */}
        <View style={styles.actionContainer}>
          <KidButton
            title="Practice Writing ✏️"
            onPress={handleNextToWriting}
            variant="secondary"
            size="large"
          />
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
    paddingBottom: 36,
  },
  letterHeroCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 24,
    alignItems: 'center',
    borderWidth: 3,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 20,
  },
  arabicHeroText: {
    fontSize: typography.size.arabicHero,
    fontWeight: typography.weight.bold,
    lineHeight: 120,
    marginVertical: 8,
  },
  transliterationText: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.heavy,
    color: colors.textPrimary,
    marginBottom: 16,
  },
  audioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },
  audioButtonPlaying: {
    backgroundColor: '#FEF3C7',
    borderColor: '#FDE047',
  },
  audioIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  audioLabel: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.bold,
    color: colors.primary,
  },
  sectionTitle: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.heavy,
    color: colors.textPrimary,
    marginBottom: 10,
    marginLeft: 4,
  },
  harakatRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  harakatTab: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: 10,
    paddingHorizontal: 6,
    marginHorizontal: 3,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
  },
  harakatTabActive: {
    borderColor: colors.primary,
    backgroundColor: '#EEF2FF',
  },
  harakatTabArabic: {
    fontSize: 24,
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
  },
  harakatTabLabel: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 4,
    fontWeight: typography.weight.medium,
  },
  exampleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 16,
    borderWidth: 2,
    borderColor: colors.border,
    marginBottom: 24,
  },
  exampleEmojiContainer: {
    width: 68,
    height: 68,
    borderRadius: radius.md,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  exampleEmoji: {
    fontSize: 38,
  },
  exampleInfo: {
    flex: 1,
  },
  exampleArabic: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
  },
  exampleTransliteration: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.bold,
    color: colors.primary,
    marginTop: 2,
  },
  exampleTranslation: {
    fontSize: typography.size.xs,
    color: colors.textSecondary,
  },
  actionContainer: {
    marginTop: 8,
  },
});
