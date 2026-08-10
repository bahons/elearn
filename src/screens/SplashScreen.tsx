import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { RootStackScreenProps } from '../types/navigation';
import { colors, radius, typography } from '../theme';
import { useProgress } from '../context/ProgressContext';

export const SplashScreen: React.FC<RootStackScreenProps<'Splash'>> = ({ navigation }) => {
  const { isLoading } = useProgress();
  const bounceAnim = React.useRef(new Animated.Value(0)).current;
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(bounceAnim, {
        toValue: 1,
        friction: 4,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      if (!isLoading) {
        navigation.replace('Home');
      }
    }, 2200);

    return () => clearTimeout(timer);
  }, [isLoading, navigation, bounceAnim, fadeAnim]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [
              {
                scale: bounceAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.3, 1],
                }),
              },
            ],
          },
        ]}
      >
        <View style={styles.iconCircle}>
          <Text style={styles.crescentIcon}>🌙</Text>
          <Text style={styles.sparkleIcon}>✨</Text>
        </View>

        <Text style={styles.arabicTitle}>تَعَلَّمْ مَعِي</Text>
        <Text style={styles.title}>KIDS ARABIC</Text>
        <Text style={styles.subtitle}>Fun & Interactive Hijaiyah</Text>

        <View style={styles.dotsRow}>
          <View style={[styles.dot, { backgroundColor: colors.accentYellow }]} />
          <View style={[styles.dot, { backgroundColor: colors.secondary }]} />
          <View style={[styles.dot, { backgroundColor: colors.accentGreen }]} />
          <View style={[styles.dot, { backgroundColor: colors.primaryLight }]} />
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  iconCircle: {
    width: 130,
    height: 130,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
    marginBottom: 24,
  },
  crescentIcon: {
    fontSize: 54,
  },
  sparkleIcon: {
    position: 'absolute',
    top: 16,
    right: 20,
    fontSize: 24,
  },
  arabicTitle: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    color: colors.primary,
    marginBottom: 8,
  },
  title: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.heavy,
    color: colors.textPrimary,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    marginTop: 6,
    fontWeight: typography.weight.medium,
  },
  dotsRow: {
    flexDirection: 'row',
    marginTop: 36,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: radius.full,
    marginHorizontal: 5,
  },
});
