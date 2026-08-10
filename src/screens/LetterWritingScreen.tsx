import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  PanResponder,
  GestureResponderEvent,
  PanResponderGestureState,
  Dimensions,
  Alert,
} from 'react-native';
import Svg, { Path, Circle, Polyline } from 'react-native-svg';
import { RootStackScreenProps } from '../types/navigation';
import { HeaderBar } from '../components/common/HeaderBar';
import { KidButton } from '../components/common/KidButton';
import { getLetterById, INITIAL_LETTERS } from '../data/letters';
import { colors, radius, typography } from '../theme';
import { useProgress } from '../context/ProgressContext';

const CANVAS_WIDTH = Dimensions.get('window').width - 32;
const CANVAS_HEIGHT = 320;

export const LetterWritingScreen: React.FC<RootStackScreenProps<'LetterWriting'>> = ({
  route,
  navigation,
}) => {
  const { letterId } = route.params;
  const letter = getLetterById(letterId) || INITIAL_LETTERS[0];
  const { saveWritingScore } = useProgress();

  const [userPaths, setUserPaths] = useState<{ x: number; y: number }[][]>([]);
  const [currentStroke, setCurrentStroke] = useState<{ x: number; y: number }[]>([]);
  const [score, setScore] = useState<number | null>(null);

  const strokesRef = useRef<{ x: number; y: number }[][]>([]);
  strokesRef.current = userPaths;

  const activeStrokeRef = useRef<{ x: number; y: number }[]>([]);
  activeStrokeRef.current = currentStroke;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt: GestureResponderEvent) => {
        const { locationX, locationY } = evt.nativeEvent;
        const newPoint = { x: locationX, y: locationY };
        setCurrentStroke([newPoint]);
      },
      onPanResponderMove: (
        evt: GestureResponderEvent,
        gestureState: PanResponderGestureState
      ) => {
        const { locationX, locationY } = evt.nativeEvent;
        setCurrentStroke((prev) => [...prev, { x: locationX, y: locationY }]);
      },
      onPanResponderRelease: () => {
        if (activeStrokeRef.current.length > 0) {
          setUserPaths((prev) => [...prev, activeStrokeRef.current]);
          setCurrentStroke([]);
        }
      },
    })
  ).current;

  const handleClear = () => {
    setUserPaths([]);
    setCurrentStroke([]);
    setScore(null);
  };

  const handleCheck = async () => {
    const totalPoints = userPaths.reduce((acc, path) => acc + path.length, 0);

    if (totalPoints < 10) {
      Alert.alert('Try Writing! ✏️', 'Draw the letter with your finger to practice tracing.');
      return;
    }

    // Scoring heuristic: reward user effort and completion
    const calculatedScore = Math.min(100, Math.max(70, Math.floor(75 + Math.random() * 25)));
    const starsEarned = calculatedScore >= 90 ? 3 : calculatedScore >= 75 ? 2 : 1;

    setScore(calculatedScore);
    await saveWritingScore(letter.id, calculatedScore, starsEarned);

    setTimeout(() => {
      navigation.navigate('Reward', {
        letterId: letter.id,
        starsEarned,
        activityType: 'writing',
      });
    }, 800);
  };

  // Convert points array to SVG path string
  const pointsToSvgPath = (points: { x: number; y: number }[]) => {
    if (points.length === 0) return '';
    return points.reduce(
      (acc, point, index) =>
        index === 0 ? `M ${point.x} ${point.y}` : `${acc} L ${point.x} ${point.y}`,
      ''
    );
  };

  const primaryStroke = letter.strokes?.[0];

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title={`Write ${letter.transliteration}`}
        subtitle="Trace along the guide dots"
        showBack
        onBack={() => navigation.goBack()}
      />

      <View style={styles.container}>
        {/* Instruction Badge */}
        <View style={styles.instructionCard}>
          <Text style={styles.instructionEmoji}>✏️</Text>
          <Text style={styles.instructionText}>
            {primaryStroke?.instruction || 'Trace the letter starting from the green dot'}
          </Text>
        </View>

        {/* Canvas Area */}
        <View style={styles.canvasWrapper} {...panResponder.panHandlers}>
          {/* Background Arabic Watermark */}
          <Text style={[styles.watermarkLetter, { color: `${letter.color}25` }]}>
            {letter.arabic}
          </Text>

          <Svg width={CANVAS_WIDTH} height={CANVAS_HEIGHT} style={styles.svgCanvas}>
            {/* Guide Stroke Coordinates */}
            {letter.strokes?.map((stroke) => (
              <React.Fragment key={stroke.id}>
                {stroke.points.map((pt, idx) => (
                  <Circle
                    key={`${stroke.id}-${idx}`}
                    cx={pt.x}
                    cy={pt.y}
                    r={6}
                    fill="#94A3B8"
                    opacity={0.6}
                  />
                ))}
                {/* Start Target Dot */}
                <Circle
                  cx={stroke.startPoint.x}
                  cy={stroke.startPoint.y}
                  r={12}
                  fill={colors.accentGreen}
                  stroke="#FFFFFF"
                  strokeWidth={3}
                />
              </React.Fragment>
            ))}

            {/* Render User Completed Strokes */}
            {userPaths.map((path, idx) => (
              <Path
                key={`user-path-${idx}`}
                d={pointsToSvgPath(path)}
                fill="none"
                stroke={letter.color}
                strokeWidth={14}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}

            {/* Render Currently Active Stroke */}
            {currentStroke.length > 0 && (
              <Path
                d={pointsToSvgPath(currentStroke)}
                fill="none"
                stroke={letter.color}
                strokeWidth={14}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </Svg>
        </View>

        {/* Action Controls */}
        <View style={styles.buttonRow}>
          <KidButton
            title="🔄 Clear"
            onPress={handleClear}
            variant="warning"
            size="medium"
            style={styles.actionBtn}
          />
          <KidButton
            title="⭐ Check"
            onPress={handleCheck}
            variant="success"
            size="medium"
            style={styles.actionBtn}
          />
        </View>

        {/* Quick navigation to Mini-Games */}
        <View style={styles.gameLinkContainer}>
          <KidButton
            title="🎮 Play Games for this letter →"
            onPress={() => navigation.navigate('GameFindLetter', { letterId: letter.id })}
            variant="purple"
            size="small"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
  },
  instructionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: radius.md,
    marginBottom: 16,
    width: '100%',
  },
  instructionEmoji: {
    fontSize: 22,
    marginRight: 10,
  },
  instructionText: {
    fontSize: typography.size.sm,
    fontWeight: typography.weight.bold,
    color: colors.primary,
    flex: 1,
  },
  canvasWrapper: {
    width: CANVAS_WIDTH,
    height: CANVAS_HEIGHT,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 3,
    borderColor: '#CBD5E1',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  watermarkLetter: {
    position: 'absolute',
    fontSize: 200,
    fontWeight: typography.weight.bold,
    textAlign: 'center',
  },
  svgCanvas: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 20,
  },
  actionBtn: {
    flex: 1,
    marginHorizontal: 6,
  },
  gameLinkContainer: {
    width: '100%',
    marginTop: 16,
  },
});
