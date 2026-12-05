import { StyleSheet, Text, View } from 'react-native';

import {
  dismissalReasonLabels,
  formatEventTime,
  type DismissalReason,
  type EventDetail,
} from '@/features/events';
import { palette, radius, spacing, typography } from '@/shared/theme';

const activityLabels: Record<string, string> = {
  detection_received: 'Detección recibida',
  decision_recorded: 'Decisión registrada',
  correction_recorded: 'Corrección · devuelta a revisión',
};

function labelFor(entry: ActivityEntry) {
  if (entry.outcome === 'confirmed') return 'Confirmada';
  if (entry.outcome === 'dismissed') {
    const reason = dismissalReasonLabels[entry.reason as DismissalReason];
    return reason ? `Descartada · ${reason}` : 'Descartada';
  }
  return activityLabels[entry.kind] ?? 'Actividad registrada';
}

type ActivityEntry = EventDetail['activity'][number];

// Trazabilidad del evento, de lo más reciente a lo más antiguo: autor, hora y motivo.
export function ReviewTimeline({ activity }: { activity: EventDetail['activity'] }) {
  return (
    <View style={styles.panel}>
      <Text accessibilityRole="header" style={styles.heading}>
        Trazabilidad
      </Text>
      {[...activity].reverse().map((entry, index) => {
        const label = labelFor(entry);
        const author = entry.actorName ?? 'Detección automática';
        const time = formatEventTime(entry.occurredAt);
        return (
          <View
            key={`${entry.kind}-${entry.occurredAt}-${index}`}
            accessible
            accessibilityLabel={[label, author, time, entry.observation].filter(Boolean).join('. ')}
            style={[styles.entry, index > 0 && styles.divided]}
          >
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.meta}>{`${author} · ${time}`}</Text>
            {entry.observation && <Text style={styles.observation}>{entry.observation}</Text>}
          </View>
        );
      })}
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
  heading: { ...typography.label14, color: palette.midnight[900] },
  entry: { gap: spacing[4] },
  divided: {
    paddingTop: spacing[12],
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.neutral[200],
  },
  label: { ...typography.label14, color: palette.neutral[900] },
  meta: { ...typography.signalBody13Comfortable, color: palette.neutral[600] },
  observation: { ...typography.body14, color: palette.neutral[700] },
});
