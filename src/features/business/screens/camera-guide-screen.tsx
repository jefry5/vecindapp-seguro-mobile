import { useRouter } from 'expo-router';

import { Button, SectionHeader, ShieldIcon } from '@/shared/components';
import { palette } from '@/shared/theme';

import { BusinessScreen } from '../components/business-screen';
import { ContextPanel } from '../components/context-panel';
import { RecordCard } from '../components/record-card';
import { useSimulatedBusinessName } from '../simulation/business-session';

const SHIELD_HEIGHT = 22;
const SHIELD_STROKE = 2;

const architecture = [
  { title: 'Cámara IP, DVR o NVR', description: 'El video permanece en la red local.' },
  { title: 'Dispositivo local', description: 'Recibe video, ejecuta la IA y genera eventos.' },
  { title: 'API y notificaciones', description: 'Envían eventos y clips breves a la app.' },
] as const;

export function CameraGuideScreen() {
  const router = useRouter();
  const businessName = useSimulatedBusinessName();

  return (
    <BusinessScreen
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
        description="El video se analiza en un dispositivo local del negocio. La app recibe eventos, estados y clips de evidencia."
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
    </BusinessScreen>
  );
}
