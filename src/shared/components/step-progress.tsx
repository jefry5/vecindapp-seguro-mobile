import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';

import { CheckIcon } from './icons';
import { motion, palette, radius, spacing, typography } from '@/shared/theme';

const DOT_SIZE = 28;

type StepProgressProps = {
  steps: readonly string[];
  // Paso en curso; los anteriores se muestran completados. Igual a `steps.length`: todo completo.
  current: number;
};

// Avance en pocos pasos (detectada → revisión → decisión): el estado se entiende de un vistazo,
// sin una lista numerada de texto.
export function StepProgress({ steps, current }: StepProgressProps) {
  const currentLabel = steps[Math.min(current, steps.length - 1)];
  return (
    <View
      accessible
      accessibilityLabel={
        current >= steps.length
          ? `Completado: ${steps.join(', ')}`
          : `Paso ${current + 1} de ${steps.length}: ${currentLabel}`
      }
      style={styles.track}
    >
      {steps.map((label, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <View key={label} style={styles.step}>
            <View style={styles.dotRow}>
              <View
                style={[
                  styles.line,
                  index === 0 ? styles.lineHidden : (done || active) && styles.lineDone,
                ]}
              />
              <Animated.View
                entering={FadeIn.delay(index * 90)
                  .duration(motion.base)
                  .reduceMotion(ReduceMotion.System)}
                style={[styles.dot, done && styles.dotDone, active && styles.dotActive]}
              >
                {done ? (
                  <CheckIcon color={palette.neutral[0]} size={14} strokeWidth={2.2} />
                ) : (
                  <Text style={[styles.dotLabel, active && styles.dotLabelActive]}>
                    {index + 1}
                  </Text>
                )}
              </Animated.View>
              <View
                style={[
                  styles.line,
                  index === steps.length - 1 ? styles.lineHidden : done && styles.lineDone,
                ]}
              />
            </View>
            <Text style={[styles.label, (done || active) && styles.labelActive]}>{label}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    paddingVertical: spacing[16],
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: palette.neutral[200],
    backgroundColor: palette.neutral[0],
  },
  step: { flex: 1, alignItems: 'center', gap: spacing[8] },
  dotRow: { flexDirection: 'row', alignItems: 'center', alignSelf: 'stretch' },
  line: { flex: 1, height: 2, backgroundColor: palette.neutral[200] },
  lineDone: { backgroundColor: palette.brand[600] },
  lineHidden: { backgroundColor: 'transparent' },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: DOT_SIZE / 2,
    borderWidth: 2,
    borderColor: palette.neutral[200],
    backgroundColor: palette.neutral[0],
  },
  dotDone: { borderColor: palette.brand[600], backgroundColor: palette.brand[600] },
  dotActive: { borderColor: palette.brand[600], backgroundColor: palette.brand[50] },
  dotLabel: { ...typography.signalLabel12, color: palette.neutral[500] },
  dotLabelActive: { color: palette.brand[700] },
  label: { ...typography.caption12, color: palette.neutral[500] },
  labelActive: { color: palette.neutral[900] },
});
