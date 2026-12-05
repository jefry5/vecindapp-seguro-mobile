import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { palette, radius, spacing, typography } from '@/shared/theme';

import { heroEntering } from './entering';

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
      <Animated.View
        entering={heroEntering(0)}
        style={[styles.iconCircle, { backgroundColor: toneBackgrounds[tone] }]}
      >
        {icon}
      </Animated.View>
      <Animated.View entering={heroEntering(1)} style={styles.copy}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        <Text style={styles.description}>{description}</Text>
      </Animated.View>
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
  title: { ...typography.heading24, color: palette.neutral[900] },
  description: { ...typography.body16, color: palette.neutral[600] },
});
