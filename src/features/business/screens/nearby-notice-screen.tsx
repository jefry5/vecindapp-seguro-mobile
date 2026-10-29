import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  acknowledgeNotice,
  refreshEvents,
  eventTypeLabel,
  fetchNearbyNotice,
  formatEventTime,
  isActiveNearbyNotice,
  useEventQuery,
} from '@/features/events';
import {
  BackHeader,
  Button,
  FeedbackToast,
  LoadingIndicator,
  ScreenLayout,
} from '@/shared/components';
import { palette, radius, spacing, typography } from '@/shared/theme';

const closedStatus = {
  pending: { label: 'AVISO VENCIDO', body: 'El aviso dejó de estar activo.' },
  confirmed: { label: 'INCIDENTE CONFIRMADO', body: 'La autoridad confirmó esta detección.' },
  dismissed: { label: 'AVISO DESCARTADO', body: 'La autoridad descartó esta detección.' },
} as const;

export function NearbyNoticeScreen() {
  const router = useRouter();
  const { avisoId } = useLocalSearchParams<{ avisoId: string }>();
  const detail = useEventQuery(() => fetchNearbyNotice(avisoId), avisoId);
  const [acknowledging, setAcknowledging] = useState(false);
  const [acknowledgedAt, setAcknowledgedAt] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const notice = detail.data;

  if (!notice) {
    return (
      <ScreenLayout gap={16}>
        <BackHeader title="Aviso cercano" onBack={() => router.back()} />
        {detail.error ? (
          <Button label="Reintentar" variant="secondary" onPress={detail.reload} />
        ) : (
          <LoadingIndicator accessibilityLabel="Cargando aviso" />
        )}
      </ScreenLayout>
    );
  }

  const pending = isActiveNearbyNotice(notice);
  const closed = closedStatus[notice.reviewStatus];
  const read = acknowledgedAt ?? notice.acknowledgedAt;
  const title = eventTypeLabel(notice.type);

  const acknowledge = async () => {
    if (acknowledging) return;
    setAcknowledging(true);
    setFailed(false);
    try {
      setAcknowledgedAt(await acknowledgeNotice(notice.eventId));
      refreshEvents();
    } catch {
      setFailed(true);
    } finally {
      setAcknowledging(false);
    }
  };

  return (
    <ScreenLayout gap={16}>
      <BackHeader title="Aviso cercano" onBack={() => router.back()} />
      <View style={styles.heading}>
        <Text style={styles.context}>SEGURIDAD EN TU ZONA</Text>
        <Text accessibilityRole="header" style={styles.title}>
          {pending ? `${title} cerca de tu negocio` : title}
        </Text>
      </View>
      <View style={[styles.panel, pending ? styles.statusPending : styles.statusClosed]}>
        <Text style={[styles.statusLabel, pending ? styles.severityHigh : styles.severityClosed]}>
          {pending ? 'PRIORIDAD ALTA' : closed.label}
        </Text>
        <Text style={styles.body}>{pending ? 'Pendiente de verificación' : closed.body}</Text>
      </View>
      <View style={[styles.panel, styles.card]}>
        <Text style={styles.distance}>{`Aproximadamente a ${notice.distanceMeters} m`}</Text>
        <Text style={styles.caption}>
          {`Detectado ${formatEventTime(notice.occurredAt)} · dentro de tu zona de 500 m`}
        </Text>
      </View>
      {pending ? (
        <>
          <View style={[styles.panel, styles.card]}>
            <Text style={styles.cardTitle}>Mantente atento y protege tu negocio</Text>
            <Text style={styles.guidance}>
              Informa a tu equipo y sigue tu protocolo de seguridad. Evita acercarte al lugar del
              incidente.
            </Text>
          </View>
          <View style={styles.actions}>
            {failed && (
              <FeedbackToast
                tone="error"
                title="No pudimos registrar la lectura"
                description="Revisa tu conexión e inténtalo de nuevo."
                onDismiss={() => setFailed(false)}
              />
            )}
            <Button
              label={read ? 'Lectura registrada' : acknowledging ? 'Registrando…' : 'Entendido'}
              disabled={!!read || acknowledging}
              onPress={acknowledge}
            />
            <Text style={styles.caption}>
              Solo registra que leíste el aviso. Su verificación continúa pendiente.
            </Text>
            <Button label="Volver a alertas" variant="ghost" onPress={() => router.back()} />
          </View>
        </>
      ) : (
        <>
          <Text style={styles.guidance}>
            El aviso deja de estar activo. Esto no implica que todos los riesgos de la zona hayan
            desaparecido.
          </Text>
          <Button label="Volver a alertas" onPress={() => router.back()} />
        </>
      )}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  heading: { gap: spacing[16] },
  context: { ...typography.caption12, color: palette.brand[600] },
  title: { ...typography.heading24, color: palette.neutral[900] },
  panel: { gap: spacing[8], padding: spacing[16], borderRadius: radius[16] },
  statusPending: { backgroundColor: palette.danger[50] },
  statusClosed: { backgroundColor: palette.neutral[100] },
  statusLabel: typography.label14,
  severityHigh: { color: palette.danger[600] },
  severityClosed: { color: palette.neutral[700] },
  body: { ...typography.body14, color: palette.neutral[900] },
  card: { backgroundColor: palette.neutral[0] },
  distance: { ...typography.heading20, color: palette.neutral[900] },
  caption: { ...typography.caption12, color: palette.neutral[700] },
  cardTitle: { ...typography.label14, color: palette.neutral[900] },
  guidance: { ...typography.body14, color: palette.neutral[700] },
  actions: { gap: spacing[4] },
});
