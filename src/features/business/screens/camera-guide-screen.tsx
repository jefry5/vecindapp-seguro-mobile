import { useRouter } from 'expo-router';

import {
  Button,
  ContextPanel,
  RecordCard,
  ScreenLayout,
  SectionHeader,
  ShieldIcon,
} from '@/shared/components';
import { palette } from '@/shared/theme';

import { discardCameraDraft } from '../drafts/camera-draft';
import { useCurrentBusiness } from '../session/current-business';

const SHIELD_HEIGHT = 22;
const SHIELD_STROKE = 2;

const architecture = [
  {
    title: 'Cámara IP, DVR o NVR',
    description: 'Necesitas su dirección, usuario y contraseña.',
    badge: 'Tu cámara',
  },
  {
    title: 'Este dispositivo',
    description: 'La app se conecta a la cámara con esos datos.',
    badge: 'Esta app',
  },
  {
    title: 'Servicio y notificaciones',
    description: 'Te avisa con eventos y clips breves.',
    badge: 'Avisos',
  },
] as const;

export function CameraGuideScreen() {
  const router = useRouter();
  const businessName = useCurrentBusiness()?.name ?? null;

  return (
    <ScreenLayout
      actions={
        <Button
          label="Continuar"
          onPress={() => {
            // Cada alta empieza vacía aunque se haya abandonado una anterior.
            discardCameraDraft();
            router.push('/camaras/datos');
          }}
        />
      }
    >
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Antes de registrar"
        description={`${businessName} · tu espacio seguro`}
        onBack={() => router.back()}
      />
      <ContextPanel
        tone="dark"
        eyebrow="TU ESPACIO SEGURO"
        title="La app registra la cámara"
        description="La app se conecta a tu cámara con sus datos de acceso. Recibes eventos, estados y clips de evidencia."
      />
      {architecture.map((item) => (
        <RecordCard
          key={item.title}
          title={item.title}
          description={item.description}
          badge={item.badge}
          icon={
            <ShieldIcon
              color={palette.midnight[900]}
              size={SHIELD_HEIGHT}
              strokeWidth={SHIELD_STROKE}
            />
          }
        />
      ))}
    </ScreenLayout>
  );
}
