import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

export type ResultTone = 'success' | 'neutral' | 'pending';

type ResultStateProps = {
  title: string;
  description: string;
  tone: ResultTone;
  icon: ReactNode;
};

const ICON_CIRCLE_SIZE = 72;

const toneBackgrounds = {
  success: palette.success[50],
  neutral: palette.neutral[100],
  pending: palette.brand[50],
} as const satisfies Record<ResultTone, string>;

export function ResultState({ title, description, tone, icon }: ResultStateProps) {
  return (
    <View style={styles.result}>
      <View style={[styles.iconCircle, { backgroundColor: toneBackgrounds[tone] }]}>{icon}</View>
      <View style={styles.copy}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  result: { gap: spacing[24] },
  iconCircle: {
    width: ICON_CIRCLE_SIZE,
    height: ICON_CIRCLE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
  },
  copy: { gap: spacing[12] },
  title: { ...typography.heading24, color: palette.midnight[900] },
  description: { ...typography.body14, color: palette.neutral[500] },
});
