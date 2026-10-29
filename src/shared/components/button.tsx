import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: ButtonVariant;
};

const HEIGHT = 52;

const variantColors = {
  primary: {
    default: {
      background: palette.brand[600],
      border: palette.brand[600],
      label: palette.neutral[0],
    },
    pressed: {
      background: palette.brand[700],
      border: palette.brand[700],
      label: palette.neutral[0],
    },
  },
  secondary: {
    default: {
      background: palette.neutral[0],
      border: palette.neutral[200],
      label: palette.brand[700],
    },
    pressed: {
      background: palette.neutral[0],
      border: palette.neutral[200],
      label: palette.brand[700],
    },
  },
  ghost: {
    default: {
      background: palette.neutral[50],
      border: palette.neutral[50],
      label: palette.neutral[700],
    },
    pressed: {
      background: palette.neutral[50],
      border: palette.neutral[50],
      label: palette.neutral[700],
    },
  },
} as const;

const disabledColors = {
  background: palette.neutral[100],
  border: palette.neutral[100],
  label: palette.neutral[400],
} as const;

export function Button({ label, variant = 'primary', disabled, ...pressableProps }: ButtonProps) {
  const colorsFor = (pressed: boolean) =>
    disabled ? disabledColors : variantColors[variant][pressed ? 'pressed' : 'default'];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: colorsFor(pressed).background, borderColor: colorsFor(pressed).border },
      ]}
      {...pressableProps}
    >
      {({ pressed }) => (
        <Text style={[styles.label, { color: colorsFor(pressed).label }]}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[8],
    paddingHorizontal: spacing[20],
    borderRadius: radius[14],
    borderWidth: 1,
  },
  label: typography.signalLabel14,
});
