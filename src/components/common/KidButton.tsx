import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { colors, radius, typography } from '../../theme';

interface KidButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'purple';
  size?: 'small' | 'medium' | 'large';
  icon?: React.ReactNode;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const KidButton: React.FC<KidButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  icon,
  disabled = false,
  style,
  textStyle,
}) => {
  const getBackgroundColor = () => {
    if (disabled) return colors.locked;
    switch (variant) {
      case 'secondary':
        return colors.secondary;
      case 'success':
        return colors.accentGreen;
      case 'warning':
        return colors.accentOrange;
      case 'purple':
        return colors.accentPurple;
      case 'primary':
      default:
        return colors.primary;
    }
  };

  const getShadowColor = () => {
    if (disabled) return colors.lockedDark;
    switch (variant) {
      case 'secondary':
        return '#BE185D';
      case 'success':
        return '#059669';
      case 'warning':
        return '#C2410C';
      case 'purple':
        return '#6D28D9';
      case 'primary':
      default:
        return '#3730A3';
    }
  };

  const getHeight = () => {
    switch (size) {
      case 'small':
        return 44;
      case 'large':
        return 64;
      case 'medium':
      default:
        return 54;
    }
  };

  const getFontSize = () => {
    switch (size) {
      case 'small':
        return typography.size.sm;
      case 'large':
        return typography.size.lg;
      case 'medium':
      default:
        return typography.size.md;
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.outerContainer,
        { backgroundColor: getShadowColor(), height: getHeight() },
        style,
      ]}
    >
      <View
        style={[
          styles.innerButton,
          {
            backgroundColor: getBackgroundColor(),
            height: getHeight() - 6,
          },
        ]}
      >
        {icon && <View style={styles.iconContainer}>{icon}</View>}
        <Text
          style={[
            styles.text,
            { fontSize: getFontSize() },
            disabled && styles.disabledText,
            textStyle,
          ]}
        >
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    borderRadius: radius.lg,
    justifyContent: 'flex-start',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
  innerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.lg,
    paddingHorizontal: 24,
  },
  iconContainer: {
    marginRight: 10,
  },
  text: {
    color: colors.textWhite,
    fontWeight: typography.weight.bold,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  disabledText: {
    color: colors.textLight,
  },
});
