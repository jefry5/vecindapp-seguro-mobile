import { useRouter } from 'expo-router';

import { Button, ResultState, ScreenLayout, SectionHeader, StoreIcon } from '@/shared/components';
import { palette } from '@/shared/theme';

import { useCurrentBusiness } from '../session/current-business';
import { AlertInboxScreen } from './alert-inbox-screen';

const ICON_SIZE = 24;
const STORE_STROKE = 2;

export function AlertsScreen() {
  const router = useRouter();
  const business = useCurrentBusiness();

  if (business) return <AlertInboxScreen />;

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
