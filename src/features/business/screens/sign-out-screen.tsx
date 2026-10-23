import { useRouter } from 'expo-router';

import { Button, ResultState, SectionHeader } from '@/shared/components';
import { palette } from '@/shared/theme';

import { BusinessScreen } from '../components/business-screen';
import { LockIcon } from '../components/icons';
import { setSimulatedBusinessName } from '../simulation/business-session';

const ICON_SIZE = 40;
const ICON_STROKE = 1.8;

export function SignOutScreen() {
  const router = useRouter();

  return (
    <BusinessScreen
      inset="comfortable"
      actions={
        <>
          <Button label="Mantener mi sesión" onPress={() => router.back()} />
          <Button
            label="Cerrar sesión"
            variant="secondary"
            onPress={() => {
              setSimulatedBusinessName(null);
              router.replace('/iniciar-sesion');
            }}
          />
        </>
      }
    >
      <SectionHeader
        context="NEGOCIO · CUENTA"
        title="Cerrar sesión"
        description="Podrás volver a ingresar con tu cuenta."
        onBack={() => router.back()}
      />
      <ResultState
        tone="neutral"
        title="¿Quieres cerrar sesión?"
        description="Tu cuenta y tus registros se mantienen guardados."
        icon={
          <LockIcon
            color={palette.neutral[700]}
            accentColor={palette.brand[600]}
            size={ICON_SIZE}
            strokeWidth={ICON_STROKE}
          />
        }
      />
    </BusinessScreen>
  );
}
