import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

export type StatusPillTone = 'pending' | 'resolved';

type StatusPillProps = { label: string; tone: StatusPillTone };

export function StatusPill({ label, tone }: StatusPillProps) {
  return (
    <View style={[styles.pill, tone === 'pending' ? styles.pendingPill : styles.resolvedPill]}>
      <View style={[styles.dot, tone === 'pending' ? styles.pendingDot : styles.resolvedDot]} />
      <Text style={[styles.label, tone === 'pending' ? styles.pending : styles.resolved]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing[6],
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[10],
    borderRadius: radius.pill,
  },
  pendingPill: { backgroundColor: palette.warning[50] },
  resolvedPill: { backgroundColor: palette.signal[50] },
  dot: { width: 6, height: 6, borderRadius: 3 },
  pendingDot: { backgroundColor: palette.warning[600] },
  resolvedDot: { backgroundColor: palette.signal[700] },
  label: typography.signalLabel12Comfortable,
  pending: { color: palette.warning[600] },
  resolved: { color: palette.signal[700] },
});
