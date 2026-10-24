import { useRouter } from 'expo-router';

import { SignOutConfirmation } from '@/shared/components';

import { endSimulatedAuthoritySession } from '../simulation/authority-session';

export function AuthoritySignOutScreen() {
  const router = useRouter();

  return (
    <SignOutConfirmation
      context="AUTORIDAD · CUENTA"
      onKeepSession={() => router.back()}
      onSignOut={() => {
        endSimulatedAuthoritySession();
        router.replace('/iniciar-sesion', { withAnchor: true });
      }}
    />
  );
}
