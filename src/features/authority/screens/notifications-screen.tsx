import { useRouter } from 'expo-router';

import { useNotificationPreferences } from '@/features/auth';
import { NotificationSettings } from '@/shared/components';

export function AuthorityNotificationsScreen() {
  const router = useRouter();
  const preferences = useNotificationPreferences();

  return (
    <NotificationSettings
      context="AUTORIDAD · CUENTA"
      previewDescription="VecindApp Seguro · Nuevo evento por revisar"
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
