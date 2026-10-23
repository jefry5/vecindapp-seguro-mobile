import { useRouter } from 'expo-router';

import { Button, SectionHeader } from '@/shared/components';
import { palette } from '@/shared/theme';

import { BusinessScreen } from '../components/business-screen';
import { ContextPanel } from '../components/context-panel';
import { CameraIcon } from '../components/icons';
import { RecordCard } from '../components/record-card';
import { simulatedCameras } from '../simulation/monitoring-data';

const ICON_SIZE = 24;
const ICON_STROKE = 1.65;

export function CameraListScreen() {
  const router = useRouter();

  return (
    <BusinessScreen
      actions={
        <Button label="Registrar cámara" onPress={() => router.push('/camaras/como-funciona')} />
      }
    >
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Mis cámaras"
        description="El video permanece en la red local del negocio."
      />
      {simulatedCameras.map((camera) => (
        <RecordCard
          key={camera.id}
          title={camera.name}
          description={camera.summary}
          badge="Monitoreada"
          tone="positive"
          icon={
            <CameraIcon
              color={palette.neutral[500]}
              accentColor={palette.neutral[500]}
              size={ICON_SIZE}
              strokeWidth={ICON_STROKE}
            />
          }
          onPress={() =>
            router.push({ pathname: '/camaras/[camaraId]', params: { camaraId: camera.id } })
          }
        />
      ))}
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="Procesamiento en el negocio"
        description="La app consulta estados, eventos y clips breves. No recibe transmisión continua."
      />
    </BusinessScreen>
  );
}
