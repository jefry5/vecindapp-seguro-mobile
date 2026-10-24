import { useRouter } from 'expo-router';

import { signOut } from '@/features/auth';
import { SignOutConfirmation } from '@/shared/components';

export function AuthoritySignOutScreen() {
  const router = useRouter();

  return (
    <SignOutConfirmation
      context="AUTORIDAD · CUENTA"
      onKeepSession={() => router.back()}
      onSignOut={signOut}
    />
  );
}
