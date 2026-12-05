import { StyleSheet, Text } from 'react-native';

import { palette, radius, sizes, spacing, typography } from '@/shared/theme';

import { PressableScale, type PressableScaleProps } from './pressable-scale';

type FilterChipProps = Omit<PressableScaleProps, 'children' | 'style'> & {
  label: string;
  selected: boolean;
};

const HEIGHT = 40;

export function FilterChip({ label, selected, ...pressableProps }: FilterChipProps) {
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityState={{ selected }}
      hitSlop={(sizes.minTouchTarget - HEIGHT) / 2}
      style={[styles.chip, selected ? styles.selected : styles.unselected]}
      {...pressableProps}
    >
      <Text style={[styles.label, { color: selected ? palette.neutral[0] : palette.neutral[700] }]}>
        {label}
      </Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[16],
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  selected: { backgroundColor: palette.brand[600], borderColor: palette.brand[600] },
  unselected: { backgroundColor: palette.neutral[0], borderColor: palette.neutral[200] },
  label: typography.label14,
});
