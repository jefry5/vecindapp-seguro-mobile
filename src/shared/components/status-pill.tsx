import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

export type StatusPillTone = 'pending' | 'resolved';

type StatusPillProps = { label: string; tone: StatusPillTone };

export function StatusPill({ label, tone }: StatusPillProps) {
  return (
    <View style={styles.pill}>
      <Text style={[styles.label, tone === 'pending' ? styles.pending : styles.resolved]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[8],
    borderRadius: radius[24],
    backgroundColor: palette.neutral[0],
  },
  label: typography.signalLabel11Comfortable,
  pending: { color: palette.warning[600] },
  resolved: { color: palette.signal[700] },
});
