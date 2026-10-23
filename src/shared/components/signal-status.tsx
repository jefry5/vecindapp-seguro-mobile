import { StyleSheet, Text, View } from 'react-native';

import { palette, spacing, typography } from '@/shared/theme';

export type SignalLevel = 'normal' | 'attention' | 'critical';

type SignalStatusProps = {
  label: string;
  level: SignalLevel;
};

const HEIGHT = 48;
const DOT_SIZE = 9;

const levelColors = {
  normal: palette.signal[700],
  attention: palette.warning[600],
  critical: palette.danger[600],
} as const satisfies Record<SignalLevel, string>;

export function SignalStatus({ label, level }: SignalStatusProps) {
  const color = levelColors[level];
  return (
    <View accessible accessibilityLabel={label} style={styles.row}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[10],
    paddingVertical: spacing[10],
    paddingHorizontal: spacing[14],
  },
  dot: { width: DOT_SIZE, height: DOT_SIZE, borderRadius: DOT_SIZE / 2 },
  label: { ...typography.signalLabel14, flexShrink: 1 },
});
