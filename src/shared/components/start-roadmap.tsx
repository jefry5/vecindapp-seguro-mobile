import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

export type RoadmapStepState = 'done' | 'current' | 'upcoming';

export type RoadmapStep = { title: string; description: string };

type StartRoadmapProps = {
  title: string;
  steps: readonly RoadmapStep[];
  currentStep: number;
};

const INDICATOR_SIZE = 28;

const indicatorColors = {
  done: { background: palette.success[50], label: palette.success[600] },
  current: { background: palette.brand[600], label: palette.neutral[0] },
  upcoming: { background: palette.neutral[100], label: palette.neutral[500] },
} as const satisfies Record<RoadmapStepState, object>;

const stateLabels = {
  done: 'completado',
  current: 'paso actual',
  upcoming: 'pendiente',
} as const satisfies Record<RoadmapStepState, string>;

export function StartRoadmap({ title, steps, currentStep }: StartRoadmapProps) {
  return (
    <View style={styles.card}>
      <Text accessibilityRole="header" style={styles.heading}>
        {title}
      </Text>
      {steps.map((step, index) => {
        const number = index + 1;
        const state: RoadmapStepState =
          number < currentStep ? 'done' : number === currentStep ? 'current' : 'upcoming';
        const colors = indicatorColors[state];
        return (
          <View
            key={step.title}
            accessible
            accessibilityLabel={`Paso ${number}, ${stateLabels[state]}: ${step.title}. ${step.description}`}
            style={styles.step}
          >
            <View style={[styles.indicator, { backgroundColor: colors.background }]}>
              <Text style={[styles.indicatorLabel, { color: colors.label }]}>
                {state === 'done' ? '✓' : number}
              </Text>
            </View>
            <View style={styles.copy}>
              <Text style={styles.title}>{step.title}</Text>
              <Text style={styles.description}>{step.description}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing[16],
    padding: spacing[16],
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: palette.neutral[200],
    backgroundColor: palette.neutral[0],
  },
  heading: { ...typography.overline12, color: palette.neutral[600] },
  step: { flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
  indicator: {
    width: INDICATOR_SIZE,
    height: INDICATOR_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
  },
  indicatorLabel: typography.label14,
  copy: { flex: 1, gap: spacing[4] },
  title: { ...typography.label14, color: palette.midnight[900] },
  description: { ...typography.signalBody13Comfortable, color: palette.neutral[600] },
});
