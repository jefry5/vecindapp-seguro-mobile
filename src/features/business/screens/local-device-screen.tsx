import { useRouter } from 'expo-router';

import { Button, SectionHeader, ShieldIcon } from '@/shared/components';
import { palette } from '@/shared/theme';

import { BusinessScreen } from '../components/business-screen';
import { ContextPanel } from '../components/context-panel';
import { RecordCard } from '../components/record-card';
import { simulatedLocalDevices } from '../simulation/local-devices';

const SHIELD_HEIGHT = 22;
const SHIELD_STROKE = 2;

export function LocalDeviceScreen() {
  const router = useRouter();
  const [device] = simulatedLocalDevices;
  const shieldIcon = (
    <ShieldIcon color={palette.midnight[900]} size={SHIELD_HEIGHT} strokeWidth={SHIELD_STROKE} />
  );

  return (
    <BusinessScreen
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
      <ContextPanel
        tone="dark"
        eyebrow="PROCESAMIENTO LOCAL"
        title={device.name}
        description={`${device.status} · ${device.branch}`}
      />
      <RecordCard
        title="Cámaras asociadas"
        description="Aún no tienes cámaras asociadas"
        badge="Sin cámaras"
        icon={shieldIcon}
      />
      <RecordCard
        title="Cómo se procesa el video"
        description="El análisis ocurre en este equipo. La app consulta eventos y clips."
        badge="Red local"
        icon={shieldIcon}
      />
    </BusinessScreen>
  );
}
