import { useRouter } from 'expo-router';

import {
  Button,
  CameraIcon,
  ContextPanel,
  RecordCard,
  ScreenLayout,
  SectionHeader,
} from '@/shared/components';
import { palette } from '@/shared/theme';

import type { Camera } from '../api/camera-api';
import { equipmentLabels, monitoringBadges } from '../camera-labels';

const ICON_SIZE = 24;
const ICON_STROKE = 1.65;

export function CameraListScreen({ cameras }: { cameras: Camera[] }) {
  const router = useRouter();

  return (
    <ScreenLayout
      actions={
        <Button label="Registrar cámara" onPress={() => router.push('/camaras/como-funciona')} />
      }
    >
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Mis cámaras"
        description="El video permanece en la red local del negocio."
      />
      {cameras.map((camera) => (
        <RecordCard
          key={camera.id}
          title={camera.name}
          description={`Cámara ${equipmentLabels[camera.equipmentType]} · zona ${camera.zone}`}
          {...monitoringBadges[camera.monitoringStatus]}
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
    </ScreenLayout>
  );
}
