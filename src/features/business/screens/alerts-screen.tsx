import { useRouter } from 'expo-router';

import {
  BellIcon,
  Button,
  ResultState,
  ScreenLayout,
  SectionHeader,
  StoreIcon,
} from '@/shared/components';
import { palette } from '@/shared/theme';

import { useSimulatedBusinessName, useSimulatedScenario } from '../simulation/business-session';
import { AlertInboxScreen } from './alert-inbox-screen';

const ICON_SIZE = 24;
const BELL_STROKE = 1.65;
const STORE_STROKE = 2;

export function AlertsScreen() {
  const router = useRouter();
  const businessName = useSimulatedBusinessName();
  const scenario = useSimulatedScenario();

  if (scenario === 'monitoring') {
    return <AlertInboxScreen />;
  }

  if (!businessName) {
    return (
      <ScreenLayout
        actionsInset="comfortable"
        actions={
          <Button
            label="Registrar mi negocio"
            onPress={() => router.push('/registro/negocio/datos')}
          />
        }
      >
        <SectionHeader
          context="NEGOCIO · ALERTAS"
          title="Alertas"
          description="Tu cuenta está lista. Configura tu negocio para empezar."
        />
        <ResultState
          tone="neutral"
          title="Primero, registra tu negocio"
          description="Después podrás añadir una cámara y activar el monitoreo. Tus alertas aparecerán aquí."
          icon={
            <StoreIcon color={palette.midnight[900]} size={ICON_SIZE} strokeWidth={STORE_STROKE} />
          }
        />
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout>
      <SectionHeader
        context="NEGOCIO · ALERTAS"
        title="Alertas"
        description={`${businessName} · tu espacio seguro`}
      />
      <ResultState
        tone="neutral"
        title="Sin alertas por ahora"
        description="Aquí verás eventos de tu negocio y avisos cercanos dentro de 500 m, incluso si aún no tienes cámaras."
        icon={<BellIcon color={palette.neutral[700]} size={ICON_SIZE} strokeWidth={BELL_STROKE} />}
      />
    </ScreenLayout>
  );
}
