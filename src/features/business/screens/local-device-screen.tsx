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

import { fetchDevice, fetchDevices } from '../api/camera-api';
import { deviceStatusLabels } from '../camera-labels';
import { QueryFeedback } from '../components/query-feedback';
import { useCurrentBusiness } from '../session/current-business';

const SHIELD_HEIGHT = 22;
const SHIELD_STROKE = 2;

// El diseño muestra un único equipo: el primero del negocio.
async function fetchMainDevice(businessId: string) {
  const [first] = await fetchDevices(businessId);
  return first ? fetchDevice(businessId, first.id) : null;
}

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
          label="Ver guía del equipo"
          onPress={() => router.push('/camaras/como-funciona', { withAnchor: true })}
        />
      }
    >
      <SectionHeader
        context="NEGOCIO · CUENTA"
        title="Equipo local"
        description="Consulta el equipo que analiza las cámaras de tu negocio."
        onBack={() => router.back()}
      />
      <QueryFeedback loading={main.loading} error={main.error} onRetry={main.reload} />
      {main.data === null && !main.loading && !main.error && (
        <ContextPanel
          tone="light"
          eyebrow="PROCESAMIENTO LOCAL"
          title="Aún no hay un equipo vinculado"
          description="El equipo local se vincula a tu negocio durante la instalación."
        />
      )}
      {main.data && (
        <>
          <ContextPanel
            tone="dark"
            eyebrow="PROCESAMIENTO LOCAL"
            title={main.data.device.name}
            description={deviceStatusLabels[main.data.device.status]}
          />
          <RecordCard
            title="Cámaras asociadas"
            description={
              cameras.length > 0
                ? cameras.map((camera) => camera.name).join(' · ')
                : 'Aún no tienes cámaras asociadas'
            }
            badge={cameras.length > 0 ? `${cameras.length} cámaras` : 'Sin cámaras'}
            icon={shieldIcon}
          />
        </>
      )}
      <RecordCard
        title="Cómo se procesa el video"
        description="El análisis ocurre en este equipo. La app consulta eventos y clips."
        badge="Red local"
        icon={shieldIcon}
      />
    </ScreenLayout>
  );
}
