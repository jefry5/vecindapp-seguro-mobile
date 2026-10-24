import { useRouter } from 'expo-router';

import { SignOutConfirmation } from '@/shared/components';

import { endSimulatedSession } from '../simulation/business-session';

export function SignOutScreen() {
  const router = useRouter();

  return (
    <SignOutConfirmation
      context="NEGOCIO · CUENTA"
      onKeepSession={() => router.back()}
      onSignOut={() => {
        endSimulatedSession();
        router.replace('/iniciar-sesion', { withAnchor: true });
      }}
    />
  );
}
