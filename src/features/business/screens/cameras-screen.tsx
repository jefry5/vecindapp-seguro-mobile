import { useRouter } from 'expo-router';

import { Button, ResultState, SectionHeader, TextLink } from '@/shared/components';
import { palette } from '@/shared/theme';

import { BusinessScreen } from '../components/business-screen';
import { CameraIcon } from '../components/icons';
import { useSimulatedBusinessName, useSimulatedScenario } from '../simulation/business-session';
import { CameraListScreen } from './camera-list-screen';

const ICON_SIZE = 24;
const ICON_STROKE = 1.65;

export function CamerasScreen() {
  const router = useRouter();
  const businessName = useSimulatedBusinessName();
  const scenario = useSimulatedScenario();

  if (scenario === 'monitoring') {
    return <CameraListScreen />;
  }

  return (
    <BusinessScreen
      actions={
        <Button label="Registrar cámara" onPress={() => router.push('/camaras/como-funciona')} />
      }
    >
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Mis cámaras"
        description={`${businessName} · tu espacio seguro`}
      />
      <ResultState
        tone="neutral"
        title="Aún no tienes cámaras registradas"
        description="Registra tu cámara para recibir alertas y mantener tu negocio más seguro."
        icon={
          <CameraIcon
            color={palette.neutral[700]}
            accentColor={palette.neutral[500]}
            size={ICON_SIZE}
            strokeWidth={ICON_STROKE}
          />
        }
      />
      <TextLink
        label="Ver guía de instalación"
        weight="compactComfortable"
        onPress={() => router.push('/camaras/como-funciona')}
      />
    </BusinessScreen>
  );
}
