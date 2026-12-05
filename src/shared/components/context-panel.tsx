import { Pressable, StyleSheet, Text } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

export type ContextPanelTone = 'dark' | 'light';

type ContextPanelProps = {
  eyebrow: string;
  title: string;
  description: string;
  tone: ContextPanelTone;
  onPress?: () => void;
};

const toneColors = {
  dark: {
    background: palette.brand[900],
    border: palette.brand[900],
    eyebrow: palette.signal[100],
    title: palette.neutral[0],
    description: palette.neutral[300],
  },
  light: {
    background: palette.neutral[0],
    border: palette.neutral[200],
    eyebrow: palette.signal[700],
    title: palette.neutral[900],
    description: palette.neutral[600],
  },
} as const satisfies Record<ContextPanelTone, object>;

export function ContextPanel({ eyebrow, title, description, tone, onPress }: ContextPanelProps) {
  const colors = toneColors[tone];
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={[styles.panel, { backgroundColor: colors.background, borderColor: colors.border }]}
    >
      <Text style={[styles.eyebrow, { color: colors.eyebrow }]}>{eyebrow}</Text>
      <Text style={[styles.title, { color: colors.title }]}>{title}</Text>
      <Text style={[styles.description, { color: colors.description }]}>{description}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  panel: {
    gap: spacing[12],
    padding: spacing[20],
    borderRadius: radius.xxl,
    borderCurve: 'continuous',
    borderWidth: 1,
  },
  eyebrow: typography.overline12,
  title: typography.heading20,
  description: typography.body14,
});
