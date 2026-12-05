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

function dotColor(entry: ActivityEntry) {
  if (entry.outcome === 'confirmed') return palette.danger[600];
  if (entry.outcome === 'dismissed') return palette.signal[700];
  if (entry.kind === 'correction_recorded') return palette.attention[500];
  return palette.brand[600];
}

const DOT_SIZE = 12;

// Trazabilidad del evento, de lo más reciente a lo más antiguo: autor, hora y motivo. Se dibuja
// como línea de tiempo con un punto de color por tipo (confirmación, descarte, corrección).
export function ReviewTimeline({ activity }: { activity: EventDetail['activity'] }) {
  const entries = [...activity].reverse();
  return (
    <View style={styles.panel}>
      <Text accessibilityRole="header" style={styles.heading}>
        Trazabilidad
      </Text>
      {entries.map((entry, index) => {
        const label = labelFor(entry);
        const author = entry.actorName ?? 'Detección automática';
        const time = formatEventTime(entry.occurredAt);
        const last = index === entries.length - 1;
        return (
          <View
            key={`${entry.kind}-${entry.occurredAt}-${index}`}
            accessible
            accessibilityLabel={[label, author, time, entry.observation].filter(Boolean).join('. ')}
            style={styles.entry}
          >
            <View style={styles.rail}>
              <View style={[styles.dot, { backgroundColor: dotColor(entry) }]} />
              {!last && <View style={styles.line} />}
            </View>
            <View style={[styles.copy, !last && styles.copySpaced]}>
              <Text style={styles.label}>{label}</Text>
              <Text style={styles.meta}>{`${author} · ${time}`}</Text>
              {entry.observation && <Text style={styles.observation}>{entry.observation}</Text>}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    gap: spacing[16],
    padding: spacing[16],
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: palette.neutral[200],
    backgroundColor: palette.neutral[0],
  },
  heading: { ...typography.overline12, color: palette.neutral[600] },
  entry: { flexDirection: 'row', gap: spacing[12] },
  rail: { width: DOT_SIZE, alignItems: 'center' },
  dot: { width: DOT_SIZE, height: DOT_SIZE, marginTop: 4, borderRadius: DOT_SIZE / 2 },
  line: { flex: 1, width: 2, marginTop: spacing[4], backgroundColor: palette.neutral[200] },
  copy: { flex: 1, gap: spacing[2] },
  copySpaced: { paddingBottom: spacing[16] },
  label: { ...typography.label14, color: palette.neutral[900] },
  meta: { ...typography.signalBody13Comfortable, color: palette.neutral[600] },
  observation: {
    ...typography.body14,
    marginTop: spacing[4],
    paddingVertical: spacing[6],
    paddingHorizontal: spacing[10],
    borderRadius: radius.md,
    color: palette.neutral[700],
    backgroundColor: palette.neutral[50],
  },
});
