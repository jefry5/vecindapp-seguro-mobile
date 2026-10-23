import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';

import {
  Button,
  ContextPanel,
  EvidencePreview,
  ScreenLayout,
  SectionHeader,
} from '@/shared/components';

import { findSimulatedAlert } from '../simulation/monitoring-data';

export function EvidenceScreen() {
  const router = useRouter();
  const { alertaId } = useLocalSearchParams<{ alertaId: string }>();
  const alert = findSimulatedAlert(alertaId);

  if (!alert) {
    return <Redirect href="/alertas" />;
  }

  const archived = alert.review !== 'pending';

  return (
    <ScreenLayout
      actions={
        archived ? (
          <Button
            label="Volver al historial"
            onPress={() => router.dismissTo('/alertas/historial')}
          />
        ) : (
          <Button label="Volver al detalle" onPress={() => router.back()} />
        )
      }
    >
      <SectionHeader
        context={archived ? 'NEGOCIO · HISTORIAL' : 'NEGOCIO · ALERTAS'}
        title="Evidencia"
        description={`Clip breve asociado al evento · ${alert.place}`}
        onBack={() => router.back()}
      />
      <EvidencePreview title="Clip de evidencia" clipSeconds={alert.clipSeconds} />
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="Señales detectadas"
        description={alert.signals}
      />
    </ScreenLayout>
  );
}
