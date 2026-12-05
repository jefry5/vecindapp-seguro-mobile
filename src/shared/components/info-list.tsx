import { Fragment } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

export type InfoRowStyle =
  | 'value'
  | 'online'
  | 'muted'
  | 'heading'
  | 'meta'
  | 'priorityHigh'
  | 'priorityMedium'
  | 'step'
  | 'stepDone';

export type InfoRow = { text: string; style: InfoRowStyle };

type InfoListProps = { rows: readonly InfoRow[] };

// Panel de datos con separadores: datos de una cámara, contexto o trazabilidad de una alerta.
export function InfoList({ rows }: InfoListProps) {
  return (
    <View style={styles.panel}>
      {rows.map((row, index) => (
        <Fragment key={row.text}>
          {index > 0 && <View style={styles.divider} />}
          <Text style={rowStyles[row.style]}>{row.text}</Text>
        </Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    gap: spacing[12],
    padding: spacing[16],
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: palette.neutral[200],
    backgroundColor: palette.neutral[0],
  },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: palette.neutral[200] },
});

const rowStyles = StyleSheet.create({
  value: { ...typography.signalBody13Comfortable, color: palette.neutral[900] },
  online: { ...typography.signalBody13Comfortable, color: palette.signal[700] },
  muted: { ...typography.signalBody13Comfortable, color: palette.neutral[500] },
  heading: { ...typography.signalLabel14Comfortable, color: palette.neutral[900] },
  meta: { ...typography.signalBody13Comfortable, color: palette.neutral[600] },
  priorityHigh: { ...typography.signalBody12Comfortable, color: palette.danger[600] },
  priorityMedium: { ...typography.signalBody12Comfortable, color: palette.warning[600] },
  step: { ...typography.timelineStep13, color: palette.neutral[900] },
  stepDone: { ...typography.signalLabel13Comfortable, color: palette.signal[700] },
});
