import { StyleSheet, Text } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

import { PressableScale, type PressableScaleProps } from './pressable-scale';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type ButtonProps = Omit<PressableScaleProps, 'children' | 'style'> & {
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
      background: palette.brand[50],
      border: palette.brand[100],
      label: palette.brand[700],
    },
  },
  ghost: {
    default: {
      background: palette.neutral[100],
      border: palette.neutral[100],
      label: palette.neutral[700],
    },
    pressed: {
      background: palette.neutral[100],
      border: palette.neutral[100],
      label: palette.neutral[900],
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
    <PressableScale
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: colorsFor(pressed).background, borderColor: colorsFor(pressed).border },
        variant === 'primary' && !disabled && styles.primaryShadow,
      ]}
      {...pressableProps}
    >
      {({ pressed }) => (
        <Text style={[styles.label, { color: colorsFor(pressed).label }]}>{label}</Text>
      )}
    </PressableScale>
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
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    borderWidth: 1,
  },
  primaryShadow: { boxShadow: '0px 1px 2px 0px rgba(37, 69, 181, 0.24)' },
  label: { ...typography.signalLabel15, textAlign: 'center' },
});
