import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import type { NotificationPermission } from '@/shared/components';

import {
  notificationPermission,
  registerForPush,
  requestNotificationPermission,
} from './push-registration';

async function currentPermission(): Promise<NotificationPermission> {
  const { granted, canAskAgain } = await notificationPermission();
  if (granted) return 'granted';
  return canAskAgain ? 'askable' : 'blocked';
}

// Estado real del permiso; se vuelve a leer al regresar de los ajustes del celular.
export function useNotificationPermission() {
  const [permission, setPermission] = useState<NotificationPermission | null>(null);

  useEffect(() => {
    const refresh = () => void currentPermission().then(setPermission);
    refresh();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') refresh();
    });
    return () => subscription.remove();
  }, []);

  const request = async () => {
    const status = await requestNotificationPermission();
    if (status === 'granted') await registerForPush().catch(() => undefined);
    setPermission(await currentPermission());
  };

  return { permission, request };
}
