import { useRouter } from 'expo-router';

import { useNotificationPreferences } from '@/features/auth';
import { useNotificationPermission } from '@/features/notifications';
import { NotificationSettings } from '@/shared/components';

export function NotificationsScreen() {
  const router = useRouter();
  const preferences = useNotificationPreferences();
  const { permission, request } = useNotificationPermission();

  return (
    <NotificationSettings
      context="NEGOCIO · CUENTA"
      permission={permission}
      onRequestPermission={() => void request()}
      previewDescription={
        preferences.hideDetails
          ? 'VecindApp Seguro · Atención requerida. Abre la app para ver los detalles.'
          : 'Posible atraco en tu negocio · Revisa la alerta y el clip en la app.'
      }
      hideDetails={preferences.hideDetails}
      canSave={preferences.changed}
      saving={preferences.saving}
      failed={preferences.failed}
      onHideDetailsChange={preferences.setHideDetails}
      onSave={async () => {
        if (await preferences.save()) router.back();
      }}
      onDismissFailure={preferences.dismissFailure}
      onBack={() => router.back()}
    />
  );
}
