import { useRouter } from 'expo-router';

import { signOut } from '@/features/auth';
import { SignOutConfirmation } from '@/shared/components';

export function AuthoritySignOutScreen() {
  const router = useRouter();

  return <SignOutConfirmation onKeepSession={() => router.back()} onSignOut={signOut} />;
}
