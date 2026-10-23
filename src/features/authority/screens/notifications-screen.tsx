import { useRouter } from 'expo-router';

import { NotificationSettings } from '@/shared/components';

export function AuthorityNotificationsScreen() {
  const router = useRouter();

  return (
    <NotificationSettings
      context="AUTORIDAD · CUENTA"
      previewDescription="VecindApp Seguro · Nuevo evento por revisar"
      onBack={() => router.back()}
    />
  );
}
