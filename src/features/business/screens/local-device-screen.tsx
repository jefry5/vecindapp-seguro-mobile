import { useRouter } from 'expo-router';

import { useApiQuery } from '@/shared/api';
import {
  Button,
  ContextPanel,
  RecordCard,
  ScreenLayout,
  SectionHeader,
  ShieldIcon,
} from '@/shared/components';
import { palette } from '@/shared/theme';

import { fetchMainDevice } from '../api/camera-api';
import { deviceStatusLabels } from '../camera-labels';
import { QueryFeedback } from '../components/query-feedback';
import { useCurrentBusiness } from '../session/current-business';

const SHIELD_HEIGHT = 22;
const SHIELD_STROKE = 2;

export function LocalDeviceScreen() {
  const router = useRouter();
  const business = useCurrentBusiness();
  const main = useApiQuery(() => fetchMainDevice(business?.id ?? ''), business?.id ?? null);
  const shieldIcon = (
    <ShieldIcon color={palette.midnight[900]} size={SHIELD_HEIGHT} strokeWidth={SHIELD_STROKE} />
  );
  const cameras = main.data?.cameras ?? [];

  return (
    <ScreenLayout
      inset="comfortable"
      actions={
        <Button
          label="Ver cómo se conecta una cámara"
          onPress={() => router.push('/camaras/como-funciona', { withAnchor: true })}
        />
      }
    >
      <SectionHeader
        context="NEGOCIO · CUENTA"
        title="Conexión de cámaras"
        description="Consulta el estado de la conexión de tus cámaras."
        onBack={() => router.back()}
      />
      <QueryFeedback loading={main.loading} error={main.error} onRetry={main.reload} />
      {main.data === null && !main.loading && !main.error && (
        <ContextPanel
          tone="light"
          eyebrow="CONEXIÓN"
          title="Aún no hay cámaras conectadas"
          description="Registra una cámara con sus datos de acceso para conectarla."
        />
      )}
      {main.data && (
        <>
          <ContextPanel
            tone="dark"
            eyebrow="CONEXIÓN"
            title={deviceStatusLabels[main.data.device.status]}
            description="Estado de la conexión de tus cámaras con el servicio."
          />
          <RecordCard
            title="Cámaras asociadas"
            description={
              cameras.length > 0
                ? cameras.map((camera) => camera.name).join(' · ')
                : 'Aún no tienes cámaras asociadas'
            }
            badge={
              cameras.length === 0
                ? 'Sin cámaras'
                : `${cameras.length} ${cameras.length === 1 ? 'cámara' : 'cámaras'}`
            }
            icon={shieldIcon}
          />
        </>
      )}
      <RecordCard
        title="Cómo funciona"
        description="Tu cámara se conecta al servicio, que analiza el video. La app consulta eventos y clips."
        badge="Conexión"
        icon={shieldIcon}
      />
    </ScreenLayout>
  );
}
