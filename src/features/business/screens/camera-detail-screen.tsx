import { useLocalSearchParams, useRouter } from 'expo-router';

import { useApiQuery } from '@/shared/api';
import {
  Button,
  CameraIcon,
  ContextPanel,
  InfoList,
  RecordCard,
  ScreenLayout,
  SectionHeader,
} from '@/shared/components';
import { palette } from '@/shared/theme';

import { fetchCamera, fetchDevice } from '../api/camera-api';
import { deviceStatusLabels, equipmentLabels, monitoringBadges } from '../camera-labels';
import { QueryFeedback } from '../components/query-feedback';
import { useCurrentBusiness } from '../session/current-business';

const ICON_SIZE = 24;
const ICON_STROKE = 1.65;

async function fetchCameraWithDevice(businessId: string, cameraId: string) {
  const camera = await fetchCamera(businessId, cameraId);
  const { device } = await fetchDevice(businessId, camera.deviceId);
  return { camera, device };
}

export function CameraDetailScreen() {
  const router = useRouter();
  const { camaraId } = useLocalSearchParams<{ camaraId: string }>();
  const business = useCurrentBusiness();
  const detail = useApiQuery(
    () => fetchCameraWithDevice(business?.id ?? '', camaraId),
    business ? `${business.id}/${camaraId}` : null,
  );
  const monitored = detail.data?.camera.monitoringStatus === 'monitored';

  return (
    <ScreenLayout
      actions={
        monitored ? (
          <Button
            label="Ver eventos"
            onPress={() =>
              router.push({ pathname: '/camaras/[camaraId]/eventos', params: { camaraId } })
            }
          />
        ) : (
          <Button label="Actualizar estado" variant="secondary" onPress={detail.reload} />
        )
      }
    >
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Detalle de cámara"
        description={`${business?.name ?? ''} · tu espacio seguro`}
        onBack={() => router.back()}
      />
      {detail.data ? (
        <>
          <RecordCard
            title={detail.data.camera.name}
            description={`${business?.name ?? ''} · Zona: ${detail.data.camera.zone}`}
            {...monitoringBadges[detail.data.camera.monitoringStatus]}
            icon={
              <CameraIcon
                color={palette.neutral[500]}
                accentColor={palette.neutral[500]}
                size={ICON_SIZE}
                strokeWidth={ICON_STROKE}
              />
            }
          />
          <InfoList
            rows={[
              {
                text: `Tipo · ${equipmentLabels[detail.data.camera.equipmentType]}`,
                style: 'value',
              },
              { text: `Canal · ${detail.data.camera.channel ?? 'Sin canal'}`, style: 'value' },
              {
                text: `${detail.data.device.name} · ${deviceStatusLabels[detail.data.device.status]}`,
                style: detail.data.device.status === 'online' ? 'online' : 'muted',
              },
            ]}
          />
          <ContextPanel
            tone="light"
            eyebrow="TU ESPACIO SEGURO"
            title={monitored ? 'Video en red local' : 'Esperando confirmación'}
            description={
              monitored
                ? 'Consulta eventos y clips de evidencia, sin video continuo en la app.'
                : 'La cámara aún no está monitoreada. Revisa el dispositivo local o vuelve a consultar.'
            }
          />
        </>
      ) : (
        <QueryFeedback loading={detail.loading} error={detail.error} onRetry={detail.reload} />
      )}
    </ScreenLayout>
  );
}
