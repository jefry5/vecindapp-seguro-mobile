import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { useSession } from '@/features/auth';
import {
  eventTypeLabel,
  fetchEvents,
  formatEventTime,
  severityLabels,
  useEventQuery,
} from '@/features/events';
import {
  AlertCard,
  BellIcon,
  EmptyNote,
  HeroHeader,
  HeroMetric,
  MenuGroup,
  MenuRow,
  QueryFeedback,
  ScreenLayout,
  ShieldAlertIcon,
  ShieldIcon,
} from '@/shared/components';
import { palette, spacing, typography } from '@/shared/theme';

import { reviewActionLabels } from '../review-labels';

const fetchScopeEvents = () => fetchEvents();

// Resumen de llegada, como el Tablero del panel web: pendientes del ámbito y la más urgente.
export function AuthorityHomeScreen() {
  const router = useRouter();
  const session = useSession();
  const events = useEventQuery(fetchScopeEvents, 'authority-home-events');
  const pending = events.data?.filter((event) => event.reviewStatus === 'pending') ?? [];
  const urgent = pending.filter((event) => event.severity === 'high');
  const mostUrgent = urgent[0] ?? pending[0];
  const firstName = session.status === 'signed-in' ? session.account.name.split(' ')[0] : null;

  return (
    <ScreenLayout
      hero={
        <HeroHeader
          eyebrow={firstName ? `Hola, ${firstName}` : 'Bienvenido'}
          title="Tu labor importa"
          subtitle="Revisa la evidencia antes de decidir."
        >
          <View style={styles.metrics}>
            <HeroMetric
              value={events.data ? pending.length : null}
              label="Pendientes"
              icon={<BellIcon color={palette.signal[100]} size={18} strokeWidth={1.8} />}
            />
            <HeroMetric
              value={events.data ? urgent.length : null}
              label="Urgentes"
              alert={urgent.length > 0}
              icon={
                <ShieldAlertIcon
                  color={urgent.length > 0 ? palette.critical[500] : palette.signal[100]}
                  size={18}
                  strokeWidth={1.8}
                />
              }
            />
          </View>
        </HeroHeader>
      }
    >
      <Text accessibilityRole="header" style={styles.groupTitle}>
        Más urgente
      </Text>
      <QueryFeedback
        loading={events.loading && !events.data}
        error={events.error}
        onRetry={events.reload}
      />
      {mostUrgent ? (
        <AlertCard
          priority={mostUrgent.severity === 'high' ? 'high' : 'medium'}
          severityLabel={severityLabels[mostUrgent.severity]}
          title={eventTypeLabel(mostUrgent.type)}
          description={`${mostUrgent.business.name} · ${formatEventTime(mostUrgent.occurredAt)}`}
          status="Revisión pendiente"
          actionLabel={reviewActionLabels[mostUrgent.severity]}
          onPress={() =>
            router.push({
              pathname: '/autoridad/incidencias/[incidenciaId]',
              params: { incidenciaId: mostUrgent.id },
            })
          }
        />
      ) : (
        events.data && <EmptyNote message="No tienes incidencias pendientes. Todo en calma." />
      )}
      <MenuGroup title="Antes de decidir">
        <MenuRow
          title="Cómo revisar una incidencia"
          description="Abre, revisa la evidencia y registra tu evaluación"
          icon={<ShieldIcon color={palette.brand[700]} size={22} strokeWidth={1.8} />}
          onPress={() => router.push('/autoridad/guia')}
        />
      </MenuGroup>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  metrics: { flexDirection: 'row', gap: spacing[12] },
  groupTitle: { ...typography.overline12, color: palette.neutral[600] },
});
