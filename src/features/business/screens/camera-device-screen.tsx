import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';

import { useIdempotencyKey } from '@/shared/api';
import {
  Button,
  CameraIcon,
  ContextPanel,
  FeedbackToast,
  RecordCard,
  ScreenLayout,
  SectionHeader,
  ShieldIcon,
} from '@/shared/components';
import { palette } from '@/shared/theme';

import { registerCamera } from '../api/camera-api';
import { cameraDraft, discardCameraDraft, keepCameraPassword } from '../drafts/camera-draft';
import { refreshCameras } from '../session/cameras-version';
import { loadCurrentBusiness, useCurrentBusiness } from '../session/current-business';

const ICON_SIZE = 22;
const ICON_STROKE = 2;

const REGISTER_FAILED = {
  tone: 'error' as const,
  title: 'No pudimos registrar la cámara',
  description: 'Revisa tu conexión e inténtalo de nuevo. Tus datos se conservan.',
};

// S05 · Transmitir desde este dispositivo: la app del negocio es el transmisor de la cámara.
export function CameraDeviceScreen() {
  const router = useRouter();
  const business = useCurrentBusiness();
  const [draft] = useState(cameraDraft);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const idempotencyKeyFor = useIdempotencyKey();

  if (!draft) return <Redirect href="/camaras/datos" />;

  const start = async () => {
    if (!business || saving) return;
    setSaving(true);
    setFailed(false);
    try {
      const camera = await registerCamera(business.id, null, draft, idempotencyKeyFor(draft));
      await keepCameraPassword(camera.id);
      discardCameraDraft();
      void loadCurrentBusiness(business.id).catch(() => undefined);
      refreshCameras();
      // Los pasos del alta se cierran: volver no debe permitir registrar la misma cámara otra vez.
      router.dismissTo('/camaras');
      router.push({ pathname: '/camaras/registrada', params: { camaraId: camera.id } });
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
            label={saving ? 'Registrando…' : 'Iniciar transmisión'}
            disabled={!business || saving}
            onPress={start}
          />
        </>
      }
    >
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Conectar tu cámara"
        description="La app se conectará a tu cámara con los datos que ingresaste."
        onBack={() => router.back()}
      />
      <RecordCard
        title={draft.name || 'Tu cámara'}
        description={
          draft.connection
            ? `${draft.connection.host}:${draft.connection.port}`
            : 'Datos de conexión pendientes'
        }
        badge="Tu cámara"
        tone="selected"
        icon={
          <ShieldIcon color={palette.midnight[900]} size={ICON_SIZE} strokeWidth={ICON_STROKE} />
        }
      />
      <RecordCard
        title="Conexión a internet"
        description="Necesaria para conectar la cámara"
        badge="Requisito"
        icon={
          <CameraIcon
            color={palette.midnight[900]}
            accentColor={palette.midnight[900]}
            size={ICON_SIZE}
            strokeWidth={ICON_STROKE}
          />
        }
      />
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="Después de conectar"
        description="Verás su estado en Mis cámaras y recibirás avisos de lo que se detecte."
      />
    </ScreenLayout>
  );
}
