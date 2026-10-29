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

import { useCurrentBusiness } from '../session/current-business';

const SHIELD_HEIGHT = 22;
const SHIELD_STROKE = 2;

const architecture = [
  { title: 'Cámara IP, DVR o NVR', description: 'Conectada a la misma red que este celular.' },
  {
    title: 'Este dispositivo',
    description: 'Recibe el video de la cámara y lo envía al servicio.',
  },
  {
    title: 'Servicio y notificaciones',
    description: 'Analiza el video y te avisa con clips breves.',
  },
] as const;

export function CameraGuideScreen() {
  const router = useRouter();
  const businessName = useCurrentBusiness()?.name ?? null;

  return (
    <ScreenLayout
      actions={<Button label="Continuar" onPress={() => router.push('/camaras/datos')} />}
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
        description="Esta app transmite el video de tu cámara al servicio, que lo analiza. Recibes eventos, estados y clips de evidencia."
      />
      {architecture.map((item) => (
        <RecordCard
          key={item.title}
          title={item.title}
          description={item.description}
          badge="Red local"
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
