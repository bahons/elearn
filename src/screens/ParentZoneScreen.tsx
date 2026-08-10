import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { RootStackScreenProps } from '../types/navigation';
import { HeaderBar } from '../components/common/HeaderBar';
import { KidButton } from '../components/common/KidButton';
import { useProgress } from '../context/ProgressContext';
import { colors, radius, typography } from '../theme';
import { INITIAL_LETTERS } from '../data/letters';

export const ParentZoneScreen: React.FC<RootStackScreenProps<'ParentZone'>> = ({
  navigation,
}) => {
  const { progress, toggleSound, toggleVoice, resetProgress } = useProgress();

  // Parental Gate Security Math Problem
  const [num1] = useState(4);
  const [num2] = useState(7);
  const [parentAnswer, setParentAnswer] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);

  const handleVerifyParent = () => {
    const sum = num1 + num2;
    if (parseInt(parentAnswer.trim(), 10) === sum) {
      setIsUnlocked(true);
    } else {
      Alert.alert('Incorrect', 'Please solve the math question to enter Parent Zone.');
    }
  };

  const handleReset = () => {
    Alert.alert(
      'Reset Progress',
      'Are you sure you want to reset all stars and letter progress?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await resetProgress();
            Alert.alert('Success', 'Progress has been reset.');
          },
        },
      ]
    );
  };

  const lettersCompletedCount = Object.values(progress.letters).filter(
    (l) => l.status === 'completed'
  ).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title="Parent Zone"
        subtitle="Родительский контроль"
        showBack
        onBack={() => navigation.goBack()}
        showStars={false}
      />

      {!isUnlocked ? (
        <View style={styles.gateContainer}>
          <View style={styles.gateCard}>
            <Text style={styles.gateIcon}>🔒</Text>
            <Text style={styles.gateTitle}>Parental Gate</Text>
            <Text style={styles.gateSubtitle}>
              Please solve this math question to enter:
            </Text>

            <Text style={styles.mathEquation}>
              {num1} + {num2} = ?
            </Text>

            <TextInput
              style={styles.mathInput}
              keyboardType="number-pad"
              placeholder="Your answer"
              placeholderTextColor="#94A3B8"
              value={parentAnswer}
              onChangeText={setParentAnswer}
            />

            <KidButton
              title="Unlock Zone"
              onPress={handleVerifyParent}
              variant="primary"
              size="medium"
              style={styles.unlockButton}
            />
          </View>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          {/* Progress Analytics Card */}
          <Text style={styles.sectionTitle}>Child Progress Overview</Text>
          <View style={styles.card}>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Total Stars ⭐</Text>
              <Text style={styles.statValue}>{progress.totalStars}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Letters Mastered</Text>
              <Text style={styles.statValue}>
                {lettersCompletedCount} / {INITIAL_LETTERS.length}
              </Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Streak</Text>
              <Text style={styles.statValue}>{progress.streakDays} Day(s)</Text>
            </View>
          </View>

          {/* App Settings Card */}
          <Text style={styles.sectionTitle}>Audio & Settings</Text>
          <View style={styles.card}>
            <View style={styles.settingRow}>
              <View>
                <Text style={styles.settingLabel}>Sound Effects</Text>
                <Text style={styles.settingDesc}>Play sounds for games and rewards</Text>
              </View>
              <Switch
                value={progress.soundEnabled}
                onValueChange={toggleSound}
                trackColor={{ false: '#CBD5E1', true: colors.accentGreen }}
              />
            </View>
            <View style={styles.statDivider} />
            <View style={styles.settingRow}>
              <View>
                <Text style={styles.settingLabel}>Voice Pronunciation</Text>
                <Text style={styles.settingDesc}>Play Arabic audio for letters and words</Text>
              </View>
              <Switch
                value={progress.voiceEnabled}
                onValueChange={toggleVoice}
                trackColor={{ false: '#CBD5E1', true: colors.accentGreen }}
              />
            </View>
          </View>

          {/* Danger Zone */}
          <Text style={styles.sectionTitle}>Data Management</Text>
          <View style={styles.card}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleReset}
              style={styles.resetButton}
            >
              <Text style={styles.resetText}>Reset All Progress</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  gateContainer: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gateCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 28,
    alignItems: 'center',
    width: '100%',
    borderWidth: 2,
    borderColor: '#CBD5E1',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  gateIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  gateTitle: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.heavy,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  gateSubtitle: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 16,
  },
  mathEquation: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.heavy,
    color: colors.primary,
    marginBottom: 16,
  },
  mathInput: {
    width: '100%',
    height: 50,
    backgroundColor: '#F8FAFC',
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    paddingHorizontal: 16,
    fontSize: typography.size.lg,
    fontWeight: typography.weight.bold,
    textAlign: 'center',
    color: colors.textPrimary,
    marginBottom: 20,
  },
  unlockButton: {
    width: '100%',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.heavy,
    color: colors.textPrimary,
    marginTop: 16,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  statLabel: {
    fontSize: typography.size.md,
    color: colors.textPrimary,
    fontWeight: typography.weight.medium,
  },
  statValue: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.heavy,
    color: colors.primary,
  },
  statDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 4,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  settingLabel: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
  },
  settingDesc: {
    fontSize: typography.size.xs,
    color: colors.textSecondary,
    marginTop: 2,
  },
  resetButton: {
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: radius.md,
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#FCA5A5',
  },
  resetText: {
    color: colors.error,
    fontWeight: typography.weight.bold,
    fontSize: typography.size.md,
  },
});
