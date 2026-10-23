import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';

import { palette, radius, sizes, spacing, typography } from '@/shared/theme';

type FilterChipProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  selected: boolean;
};

const HEIGHT = 44;

export function FilterChip({ label, selected, ...pressableProps }: FilterChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      hitSlop={(sizes.minTouchTarget - HEIGHT) / 2}
      style={[styles.chip, selected ? styles.selected : styles.unselected]}
      {...pressableProps}
    >
      <Text style={[styles.label, { color: selected ? palette.neutral[0] : palette.neutral[500] }]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[12],
    padding: spacing[8],
    borderRadius: radius[12],
  },
  selected: { backgroundColor: palette.brand[600] },
  unselected: { backgroundColor: palette.neutral[0] },
  label: typography.label14,
});
