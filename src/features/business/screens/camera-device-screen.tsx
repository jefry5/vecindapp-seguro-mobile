import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';

import { useApiQuery, useIdempotencyKey } from '@/shared/api';
import {
  Button,
  ContextPanel,
  FeedbackToast,
  RecordCard,
  ScreenLayout,
  SectionHeader,
  ShieldIcon,
} from '@/shared/components';
import { palette } from '@/shared/theme';

import { fetchDevices, registerCamera } from '../api/camera-api';
import { deviceStatusLabels } from '../camera-labels';
import { QueryFeedback } from '../components/query-feedback';
import { cameraDraft, discardCameraDraft } from '../drafts/camera-draft';
import { loadCurrentBusiness, useCurrentBusiness } from '../session/current-business';

const SHIELD_HEIGHT = 22;
const SHIELD_STROKE = 2;

const REGISTER_FAILED = {
  tone: 'error' as const,
  title: 'No pudimos registrar la cámara',
  description: 'Revisa tu conexión e inténtalo de nuevo.',
};

export function CameraDeviceScreen() {
  const router = useRouter();
  const business = useCurrentBusiness();
  const [draft] = useState(cameraDraft);
  const devices = useApiQuery(() => fetchDevices(business?.id ?? ''), business?.id ?? null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const idempotencyKeyFor = useIdempotencyKey();

  if (!draft) return <Redirect href="/camaras/datos" />;

  const deviceId = selectedId ?? devices.data?.[0]?.id ?? null;

  const register = async () => {
    if (!business || !deviceId || saving) return;
    setSaving(true);
    setFailed(false);
    try {
      const payload = { deviceId, ...draft };
      const camera = await registerCamera(business.id, deviceId, draft, idempotencyKeyFor(payload));
      discardCameraDraft();
      void loadCurrentBusiness(business.id).catch(() => undefined);
      router.replace({ pathname: '/camaras/registrada', params: { camaraId: camera.id } });
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenLayout
      actions={
        <>
          {failed && <FeedbackToast {...REGISTER_FAILED} onDismiss={() => setFailed(false)} />}
          <Button
            label={saving ? 'Registrando…' : 'Registrar cámara'}
            disabled={!deviceId || saving}
            onPress={register}
          />
        </>
      }
    >
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Asignar dispositivo local"
        description="Selecciona el equipo del negocio que procesará esta cámara."
        onBack={() => router.back()}
      />
      <QueryFeedback loading={devices.loading} error={devices.error} onRetry={devices.reload} />
      {devices.data?.map((device) => {
        const selected = device.id === deviceId;
        return (
          <RecordCard
            key={device.id}
            title={device.name}
            description={deviceStatusLabels[device.status]}
            badge={selected ? 'Seleccionado' : 'Seleccionar'}
            tone={selected ? 'selected' : device.status === 'online' ? 'neutral' : 'unavailable'}
            showChevron={selected}
            onPress={() => setSelectedId(device.id)}
            icon={
              <ShieldIcon
                color={palette.midnight[900]}
                size={SHIELD_HEIGHT}
                strokeWidth={SHIELD_STROKE}
              />
            }
          />
        );
      })}
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="¿No aparece tu dispositivo?"
        description="Comprueba que esté encendido y vinculado al negocio."
      />
    </ScreenLayout>
  );
}
