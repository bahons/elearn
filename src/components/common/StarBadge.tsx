import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, typography } from '../../theme';

interface StarBadgeProps {
  count: number;
}

export const StarBadge: React.FC<StarBadgeProps> = ({ count }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.starIcon}>⭐</Text>
      <Text style={styles.countText}>{count}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    borderWidth: 2,
    borderColor: colors.accentYellow,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.full,
    shadowColor: colors.accentYellowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  starIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  countText: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.heavy,
    color: '#B45309',
  },
});
