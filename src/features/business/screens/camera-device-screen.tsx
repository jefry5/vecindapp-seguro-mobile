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

import { simulatedLocalDevices } from '../simulation/local-devices';

const SHIELD_HEIGHT = 22;
const SHIELD_STROKE = 2;

export function CameraDeviceScreen() {
  const router = useRouter();

  return (
    <ScreenLayout
      actions={
        <Button label="Registrar cámara" onPress={() => router.push('/camaras/registrada')} />
      }
    >
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Asignar dispositivo local"
        description="Selecciona el equipo del negocio que procesará esta cámara."
        onBack={() => router.back()}
      />
      {simulatedLocalDevices.map((device, index) => {
        const online = device.status === 'En línea';
        return (
          <RecordCard
            key={device.id}
            title={device.name}
            description={`${device.status} · ${device.branch}`}
            badge={index === 0 ? 'Seleccionado' : 'Información'}
            tone={index === 0 ? 'selected' : online ? 'neutral' : 'unavailable'}
            showChevron={index === 0}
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
