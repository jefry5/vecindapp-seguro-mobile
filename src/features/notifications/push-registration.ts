import Constants from 'expo-constants';
import { randomUUID } from 'expo-crypto';
import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import { apiRequest } from '@/shared/api';
import { palette } from '@/shared/theme';

const INSTALLATION_KEY = 'vecindapp.installation-id';
// Debe coincidir con `channelId` del backend (integrations/expo_push.py).
const ALERTS_CHANNEL = 'alerts';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Identidad local de esta instalación (no del dispositivo ni de su ubicación).
async function installationId() {
  const stored = await SecureStore.getItemAsync(INSTALLATION_KEY);
  if (stored) return stored;
  const created = randomUUID();
  await SecureStore.setItemAsync(INSTALLATION_KEY, created);
  return created;
}

async function ensureAlertsChannel() {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(ALERTS_CHANNEL, {
    name: 'Alertas de seguridad',
    importance: AndroidImportance.HIGH,
    lightColor: palette.danger[600],
  });
}

function projectId() {
  const id: unknown = Constants.expoConfig?.extra?.eas?.projectId;
  if (typeof id !== 'string' || !id) throw new Error('Falta extra.eas.projectId en app.json.');
  return id;
}

// Android informa `denied` antes de preguntar; `canAskAgain` distingue si aún se puede pedir.
export async function notificationPermission() {
  const { granted, canAskAgain } = await Notifications.getPermissionsAsync();
  return { granted, canAskAgain };
}

export async function requestNotificationPermission() {
  await ensureAlertsChannel();
  const { status } = await Notifications.requestPermissionsAsync();
  return status;
}

// NTF-SUBSCRIBE: solo con permiso concedido; repetirlo reemplaza el token.
export async function registerForPush() {
  if (!(await notificationPermission()).granted) return false;
  await ensureAlertsChannel();
  const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId: projectId() });
  await apiRequest(`/me/subscriptions/${await installationId()}`, {
    method: 'PUT',
    body: { channel: 'mobile_push', registration: { token } },
  });
  return true;
}

// NTF-UNSUBSCRIBE: al cerrar sesión, para no enviar avisos de esta cuenta a la siguiente.
export async function unregisterFromPush() {
  const stored = await SecureStore.getItemAsync(INSTALLATION_KEY);
  if (!stored) return;
  await apiRequest(`/me/subscriptions/${stored}`, { method: 'DELETE', timeoutMs: 5_000 });
}
