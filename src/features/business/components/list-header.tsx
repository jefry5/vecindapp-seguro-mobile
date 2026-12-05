import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette, radius, sizes, spacing, typography } from '@/shared/theme';

type ListHeaderProps = {
  title: string;
  actionLabel: string;
  onAction: () => void;
  // «Ver activas» lleva fondo blanco en Figma; «Historial», no.
  filledAction?: boolean;
};

const ACTION_HEIGHT = 44;

export function ListHeader({ title, actionLabel, onAction, filledAction }: ListHeaderProps) {
  return (
    <View style={styles.row}>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Pressable
        accessibilityRole="button"
        hitSlop={(sizes.minTouchTarget - ACTION_HEIGHT) / 2}
        onPress={onAction}
        style={({ pressed }) => [
          styles.action,
          filledAction && styles.actionFilled,
          pressed && styles.actionPressed,
        ]}
      >
        <Text style={styles.actionLabel}>{actionLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { ...typography.heading24, color: palette.neutral[900], flexShrink: 1 },
  action: {
    minHeight: ACTION_HEIGHT,
    justifyContent: 'center',
    paddingHorizontal: spacing[12],
    borderRadius: radius.pill,
  },
  actionFilled: {
    borderWidth: 1,
    borderColor: palette.neutral[200],
    backgroundColor: palette.neutral[0],
  },
  actionPressed: { backgroundColor: palette.brand[50] },
  actionLabel: { ...typography.label14, color: palette.brand[700] },
});
