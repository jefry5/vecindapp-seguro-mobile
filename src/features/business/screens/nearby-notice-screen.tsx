import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { BackHeader, Button } from '@/shared/components';
import { palette, radius, spacing, typography } from '@/shared/theme';

import { BusinessScreen } from '../components/business-screen';
import { findSimulatedNearbyNotice } from '../simulation/monitoring-data';

export function NearbyNoticeScreen() {
  const router = useRouter();
  const { avisoId } = useLocalSearchParams<{ avisoId: string }>();
  const notice = findSimulatedNearbyNotice(avisoId);

  if (!notice) {
    return <Redirect href="/alertas" />;
  }

  const pending = notice.verification === 'pending';

  return (
    <BusinessScreen gap={16}>
      <BackHeader title="Aviso cercano" onBack={() => router.back()} />
      <View style={styles.heading}>
        <Text style={styles.context}>SEGURIDAD EN TU ZONA</Text>
        <Text accessibilityRole="header" style={styles.title}>
          {pending ? `${notice.title} cerca de tu negocio` : notice.title}
        </Text>
      </View>
      <View style={[styles.panel, pending ? styles.statusPending : styles.statusClosed]}>
        <Text style={[styles.statusLabel, pending ? styles.severityHigh : styles.severityClosed]}>
          {pending ? 'PRIORIDAD ALTA' : 'AVISO DESCARTADO'}
        </Text>
        <Text style={styles.body}>
          {pending ? 'Pendiente de verificación' : 'La autoridad descartó esta detección.'}
        </Text>
      </View>
      <View style={[styles.panel, styles.card]}>
        <Text style={styles.distance}>{`Aproximadamente a ${notice.distanceMeters} m`}</Text>
        <Text
          style={styles.caption}
        >{`Detectado ${notice.time} · dentro de tu zona de 500 m`}</Text>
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
            {/* Registrar la lectura del aviso requiere el contrato de API. */}
            <Button label="Entendido" />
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
    </BusinessScreen>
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
