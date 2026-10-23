import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';

import { Button, SectionHeader } from '@/shared/components';
import { palette } from '@/shared/theme';

import { BusinessScreen } from '../components/business-screen';
import { ContextPanel } from '../components/context-panel';
import { CameraIcon } from '../components/icons';
import { InfoList } from '../components/info-list';
import { RecordCard } from '../components/record-card';
import { useSimulatedBusinessName, useSimulatedScenario } from '../simulation/business-session';
import { findSimulatedCamera } from '../simulation/monitoring-data';

const ICON_SIZE = 24;
const ICON_STROKE = 1.65;

export function CameraDetailScreen() {
  const router = useRouter();
  const { camaraId } = useLocalSearchParams<{ camaraId: string }>();
  const businessName = useSimulatedBusinessName();
  // En el primer uso la cámara recién registrada aún espera al dispositivo local.
  const isPending = useSimulatedScenario() === 'first-use';
  const camera = findSimulatedCamera(camaraId);

  if (!camera) {
    return <Redirect href="/camaras" />;
  }

  return (
    <BusinessScreen
      actions={
        isPending ? (
          // Consultar el estado de vinculación requiere el contrato de API.
          <Button label="Actualizar estado" variant="secondary" />
        ) : (
          <Button
            label="Ver eventos"
            onPress={() =>
              router.push({
                pathname: '/camaras/[camaraId]/eventos',
                params: { camaraId: camera.id },
              })
            }
          />
        )
      }
    >
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Detalle de cámara"
        description={`${businessName} · tu espacio seguro`}
        onBack={() => router.back()}
      />
      <RecordCard
        title={camera.name}
        description={`${businessName} · Zona: ${camera.zone}`}
        badge={isPending ? 'Pendiente de vinculación' : 'Monitoreada'}
        tone={isPending ? 'pending' : 'positive'}
        icon={
          <CameraIcon
            color={palette.neutral[500]}
            accentColor={palette.neutral[500]}
            size={ICON_SIZE}
            strokeWidth={ICON_STROKE}
          />
        }
      />
      {isPending ? (
        <>
          <InfoList
            rows={[
              { text: `Tipo · ${camera.type}`, style: 'value' },
              { text: `Canal · Canal ${camera.channel}`, style: 'value' },
              { text: 'Procesamiento · Equipo local 01', style: 'value' },
            ]}
          />
          <ContextPanel
            tone="light"
            eyebrow="TU ESPACIO SEGURO"
            title="Esperando confirmación"
            description="La cámara aún no está monitoreada. Revisa el dispositivo local o vuelve a consultar."
          />
        </>
      ) : (
        <>
          <InfoList
            rows={[
              { text: `Tipo · ${camera.type}     Canal · ${camera.channel}`, style: 'value' },
              { text: 'Dispositivo local · En línea', style: 'online' },
              { text: `Última actividad · ${camera.lastActivity}`, style: 'muted' },
            ]}
          />
          <ContextPanel
            tone="light"
            eyebrow="TU ESPACIO SEGURO"
            title="Video en red local"
            description="Consulta eventos y clips de evidencia, sin video continuo en la app."
          />
        </>
      )}
    </BusinessScreen>
  );
}
