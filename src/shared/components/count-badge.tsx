import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, typography } from '@/shared/theme';

export type CountBadgeTone = 'neutral' | 'active';

type CountBadgeProps = {
  count: number;
  tone?: CountBadgeTone;
  accessibilityLabel?: string;
};

const SIZE = 22;

export function CountBadge({ count, tone = 'neutral', accessibilityLabel }: CountBadgeProps) {
  const active = tone === 'active';
  return (
    <View
      accessible
      accessibilityLabel={accessibilityLabel ?? String(count)}
      style={[styles.badge, active && styles.badgeActive]}
    >
      <Text style={[styles.count, active && styles.countActive]}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    minWidth: SIZE,
    height: SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: palette.neutral[200],
  },
  badgeActive: { backgroundColor: palette.brand[600] },
  count: { ...typography.signalLabel12, color: palette.neutral[700] },
  countActive: { color: palette.neutral[0] },
});
