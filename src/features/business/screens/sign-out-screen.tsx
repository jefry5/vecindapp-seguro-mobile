import { useRouter } from 'expo-router';

import { signOut } from '@/features/auth';
import { SignOutConfirmation } from '@/shared/components';

export function SignOutScreen() {
  const router = useRouter();

  return (
    <SignOutConfirmation
      context="NEGOCIO · CUENTA"
      onKeepSession={() => router.back()}
      onSignOut={signOut}
    />
  );
}
