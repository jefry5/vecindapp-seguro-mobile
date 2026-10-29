import { StyleSheet, Text, View } from 'react-native';

import { palette, spacing, typography } from '@/shared/theme';

type ProgressBarProps = {
  label: string;
  stepLabel: string;
  progress: number;
};

const TRACK_HEIGHT = 6;

export function ProgressBar({ label, stepLabel, progress }: ProgressBarProps) {
  const percent = Math.round(Math.min(Math.max(progress, 0), 1) * 100);
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={`${label}, ${stepLabel}`}
      accessibilityValue={{ min: 0, max: 100, now: percent }}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.step}>{stepLabel}</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percent}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing[8] },
  header: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing[8] },
  label: { ...typography.signalLabel12, color: palette.neutral[700], flexShrink: 1 },
  step: { ...typography.caption12, color: palette.neutral[500] },
  track: {
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    backgroundColor: palette.neutral[200],
    overflow: 'hidden',
  },
  fill: {
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    backgroundColor: palette.brand[600],
  },
});
