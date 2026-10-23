import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, typography } from '@/shared/theme';

type CountBadgeProps = {
  count: number;
  accessibilityLabel?: string;
};

const SIZE = 22;

export function CountBadge({ count, accessibilityLabel }: CountBadgeProps) {
  return (
    <View accessible accessibilityLabel={accessibilityLabel ?? String(count)} style={styles.badge}>
      <Text style={styles.count}>{count}</Text>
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
  count: { ...typography.signalLabel12, color: palette.neutral[700] },
});
