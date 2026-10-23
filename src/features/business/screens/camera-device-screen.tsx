import { useRouter } from 'expo-router';

import { Button, SectionHeader, ShieldIcon } from '@/shared/components';
import { palette } from '@/shared/theme';

import { BusinessScreen } from '../components/business-screen';
import { ContextPanel } from '../components/context-panel';
import { RecordCard } from '../components/record-card';
import { simulatedLocalDevices } from '../simulation/local-devices';

const SHIELD_HEIGHT = 22;
const SHIELD_STROKE = 2;

export function CameraDeviceScreen() {
  const router = useRouter();

  return (
    <BusinessScreen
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
    </BusinessScreen>
  );
}
