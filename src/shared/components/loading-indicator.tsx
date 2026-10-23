import { useEffect, useState } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';

import { palette } from '@/shared/theme';

type LoadingIndicatorProps = {
  accessibilityLabel?: string;
};

const DOT_COUNT = 3;
const DOT_SIZE = 6;
const DOT_GAP = 5;
const STEP_MS = 300;

export function LoadingIndicator({ accessibilityLabel = 'Cargando' }: LoadingIndicatorProps) {
  const [activeDot, setActiveDot] = useState(1);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    let unmounted = false;
    AccessibilityInfo.isReduceMotionEnabled().then((reduceMotion) => {
      if (reduceMotion || unmounted) return;
      interval = setInterval(() => setActiveDot((dot) => (dot + 1) % DOT_COUNT), STEP_MS);
    });
    return () => {
      unmounted = true;
      clearInterval(interval);
    };
  }, []);

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      style={styles.row}
    >
      {Array.from({ length: DOT_COUNT }, (_, dot) => (
        <View
          key={dot}
          style={[
            styles.dot,
            { backgroundColor: dot === activeDot ? palette.brand[600] : palette.brand[300] },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: DOT_GAP },
  dot: { width: DOT_SIZE, height: DOT_SIZE, borderRadius: DOT_SIZE / 2 },
});
