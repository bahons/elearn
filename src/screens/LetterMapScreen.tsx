import React from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView, Text } from 'react-native';
import { RootStackScreenProps } from '../types/navigation';
import { HeaderBar } from '../components/common/HeaderBar';
import { LetterCard } from '../components/letters/LetterCard';
import { INITIAL_LETTERS } from '../data/letters';
import { useProgress } from '../context/ProgressContext';
import { colors, typography } from '../theme';

export const LetterMapScreen: React.FC<RootStackScreenProps<'LetterMap'>> = ({
  navigation,
}) => {
  const { getLetterStatus, getLetterStars } = useProgress();

  const handleSelectLetter = (letterId: string) => {
    navigation.navigate('LetterLearn', { letterId });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Hijaiyah Map"
        subtitle="حروف الهجاء"
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.bannerContainer}>
          <Text style={styles.bannerEmoji}>🌟</Text>
          <View>
            <Text style={styles.bannerTitle}>Complete letters to unlock more!</Text>
            <Text style={styles.bannerSubtitle}>Earn stars by learning, writing & games</Text>
          </View>
        </View>

        <View style={styles.cardsGrid}>
          {INITIAL_LETTERS.map((letter) => {
            const status = getLetterStatus(letter.id);
            const stars = getLetterStars(letter.id);

            return (
              <LetterCard
                key={letter.id}
                letter={letter}
                status={status}
                stars={stars}
                onPress={() => handleSelectLetter(letter.id)}
              />
            );
          })}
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
    paddingBottom: 32,
  },
  bannerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF9C3',
    borderWidth: 1,
    borderColor: '#FDE047',
    padding: 12,
    borderRadius: 16,
    marginBottom: 16,
  },
  bannerEmoji: {
    fontSize: 28,
    marginRight: 10,
  },
  bannerTitle: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.bold,
    color: '#854D0E',
  },
  bannerSubtitle: {
    fontSize: typography.size.xs,
    color: '#A16207',
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
