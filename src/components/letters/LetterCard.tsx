import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LetterData, LetterStatus } from '../../types';
import { colors, radius, typography } from '../../theme';

interface LetterCardProps {
  letter: LetterData;
  status: LetterStatus;
  stars: number;
  onPress: () => void;
}

export const LetterCard: React.FC<LetterCardProps> = ({
  letter,
  status,
  stars,
  onPress,
}) => {
  const isLocked = status === 'locked';

  const renderStars = () => {
    return (
      <View style={styles.starsRow}>
        {[1, 2, 3].map((starIndex) => (
          <Text
            key={starIndex}
            style={[
              styles.starIcon,
              starIndex <= stars ? styles.starActive : styles.starInactive,
            ]}
          >
            ⭐
          </Text>
        ))}
      </View>
    );
  };

  return (
    <TouchableOpacity
      activeOpacity={isLocked ? 1 : 0.85}
      onPress={isLocked ? undefined : onPress}
      style={[
        styles.outerCard,
        {
          backgroundColor: isLocked ? '#94A3B8' : letter.color,
        },
      ]}
    >
      <View
        style={[
          styles.innerCard,
          isLocked && styles.innerCardLocked,
        ]}
      >
        <View style={styles.orderBadge}>
          <Text style={styles.orderText}>{letter.order}</Text>
        </View>

        {isLocked ? (
          <View style={styles.lockedContainer}>
            <Text style={styles.lockedIcon}>🔒</Text>
            <Text style={styles.arabicLetterLocked}>{letter.arabic}</Text>
          </View>
        ) : (
          <View style={styles.contentContainer}>
            <Text style={[styles.arabicLetter, { color: letter.color }]}>
              {letter.arabic}
            </Text>
            <Text style={styles.letterName}>{letter.transliteration}</Text>
            {renderStars()}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  outerCard: {
    width: '46%',
    margin: '2%',
    borderRadius: radius.lg,
    paddingBottom: 6,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  innerCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 160,
  },
  innerCardLocked: {
    backgroundColor: '#F1F5F9',
  },
  orderBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    width: 26,
    height: 26,
    borderRadius: radius.full,
    backgroundColor: '#EEF2F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderText: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.bold,
    color: colors.textSecondary,
  },
  lockedContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockedIcon: {
    fontSize: 28,
    marginBottom: 6,
  },
  arabicLetterLocked: {
    fontSize: 48,
    color: '#CBD5E1',
    fontWeight: typography.weight.bold,
  },
  contentContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  arabicLetter: {
    fontSize: 56,
    fontWeight: typography.weight.bold,
    lineHeight: 68,
  },
  letterName: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
    marginTop: 4,
  },
  starsRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  starIcon: {
    fontSize: 14,
    marginHorizontal: 1,
  },
  starActive: {
    opacity: 1,
  },
  starInactive: {
    opacity: 0.25,
  },
});
