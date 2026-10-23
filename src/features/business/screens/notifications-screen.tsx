import { useRouter } from 'expo-router';

import { NotificationSettings } from '@/shared/components';

export function NotificationsScreen() {
  const router = useRouter();

  return (
    <NotificationSettings
      context="NEGOCIO · CUENTA"
      previewDescription="VecindApp Seguro · Nueva alerta disponible"
      onBack={() => router.back()}
    />
  );
}
