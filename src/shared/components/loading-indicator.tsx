import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import { palette } from '@/shared/theme';

type LoadingIndicatorProps = {
  accessibilityLabel?: string;
};

const DOT_COUNT = 3;
const DOT_SIZE = 6;
const DOT_GAP = 5;
const STEP_MS = 300;

// Tres puntos que se encienden en secuencia. Corre en el hilo de interfaz: sigue fluido aunque
// la app esté ocupada cargando, que es justo cuando se muestra.
export function LoadingIndicator({ accessibilityLabel = 'Cargando' }: LoadingIndicatorProps) {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      style={styles.row}
    >
      {Array.from({ length: DOT_COUNT }, (_, dot) => (
        <Dot key={dot} index={dot} />
      ))}
    </View>
  );
}

function Dot({ index }: { index: number }) {
  const reducedMotion = useReducedMotion();
  const lit = useSharedValue(index === 1 ? 1 : 0);

  useEffect(() => {
    if (reducedMotion) return;
    lit.set(
      withDelay(
        index * STEP_MS,
        withRepeat(
          withSequence(
            withTiming(1, { duration: STEP_MS }),
            withTiming(0, { duration: STEP_MS * (DOT_COUNT - 1) }),
          ),
          -1,
        ),
      ),
    );
  }, [index, lit, reducedMotion]);

  return <Animated.View style={[styles.dot, useDotStyle(lit)]} />;
}

function useDotStyle(lit: SharedValue<number>) {
  return useAnimatedStyle(() => ({
    opacity: 0.35 + lit.get() * 0.65,
    transform: [{ scale: 0.85 + lit.get() * 0.15 }],
  }));
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: DOT_GAP },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    backgroundColor: palette.brand[600],
  },
});
