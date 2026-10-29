import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import { useApiQuery } from '@/shared/api';
import {
  Button,
  CameraIcon,
  ContextPanel,
  FeedbackToast,
  InfoList,
  RecordCard,
  ScreenLayout,
  SectionHeader,
} from '@/shared/components';
import { palette } from '@/shared/theme';

import { fetchCamera, fetchDevice, setCameraTransmission } from '../api/camera-api';
import { cameraBadge, deviceStatusLabels, equipmentLabels } from '../camera-labels';
import { QueryFeedback } from '../components/query-feedback';
import { refreshCameras } from '../session/cameras-version';
import { loadCurrentBusiness, useCurrentBusiness } from '../session/current-business';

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
  const [changing, setChanging] = useState(false);
  const [changeFailed, setChangeFailed] = useState(false);
  const camera = detail.data?.camera;
  const paused = camera?.transmissionStatus === 'paused';
  const monitored = !paused && camera?.monitoringStatus === 'monitored';

  // Solo se muestra el nuevo estado cuando el backend lo confirma.
  const toggleTransmission = async () => {
    if (!business || !camera || changing) return;
    setChanging(true);
    setChangeFailed(false);
    try {
      await setCameraTransmission(business.id, camera.id, paused ? 'active' : 'paused');
      refreshCameras();
      // Inicio cuenta las cámaras en monitoreo: pausar o reanudar cambia ese resumen.
      void loadCurrentBusiness(business.id).catch(() => undefined);
      detail.reload();
    } catch {
      setChangeFailed(true);
    } finally {
      setChanging(false);
    }
  };

  return (
    <ScreenLayout
      actions={
        <>
          {changeFailed && (
            <FeedbackToast
              tone="error"
              title="No pudimos cambiar la transmisión"
              description="Revisa tu conexión e inténtalo de nuevo."
              onDismiss={() => setChangeFailed(false)}
            />
          )}
          {paused ? null : monitored ? (
            <Button
              label="Ver eventos"
              onPress={() =>
                router.push({ pathname: '/camaras/[camaraId]/eventos', params: { camaraId } })
              }
            />
          ) : (
            <Button label="Actualizar estado" onPress={detail.reload} />
          )}
          {camera && (
            <Button
              label={
                changing ? 'Guardando…' : paused ? 'Reanudar transmisión' : 'Pausar transmisión'
              }
              variant="secondary"
              disabled={changing}
              onPress={toggleTransmission}
            />
          )}
        </>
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
            {...cameraBadge(detail.data.camera)}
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
              {
                text: `Canal · ${detail.data.camera.channel ?? detail.data.camera.connection?.path ?? 'Sin canal'}`,
                style: 'value',
              },
              {
                text: `Transmisor · ${detail.data.device.name} · ${deviceStatusLabels[detail.data.device.status]}`,
                style: detail.data.device.status === 'online' ? 'online' : 'muted',
              },
            ]}
          />
          <ContextPanel
            tone="light"
            eyebrow="TU ESPACIO SEGURO"
            title={
              paused
                ? 'Pausaste el envío de video'
                : monitored
                  ? 'Este dispositivo transmite'
                  : 'Esperando confirmación'
            }
            description={
              paused
                ? 'La cámara sigue registrada. El servicio no recibe video ni genera nuevas detecciones hasta que reanudes.'
                : monitored
                  ? 'Consulta su estado o pausa la transmisión cuando lo necesites.'
                  : 'El servicio aún no confirma video de esta cámara. Vuelve a consultar en unos segundos.'
            }
          />
        </>
      ) : (
        <QueryFeedback loading={detail.loading} error={detail.error} onRetry={detail.reload} />
      )}
    </ScreenLayout>
  );
}
