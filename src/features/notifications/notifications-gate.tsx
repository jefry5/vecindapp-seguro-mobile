import * as Notifications from 'expo-notifications';
import { useRouter, type Href } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { useEffect } from 'react';

import { registerSignOutTask } from '@/features/auth';

import { notificationPermission, registerForPush, unregisterFromPush } from './push-registration';

const ONBOARDING_KEY = 'vecindapp.push-onboarding-seen';

// El hook puede entregar la misma respuesta varias veces; se abre una sola vez.
let lastOpenedNotification: string | null = null;

registerSignOutTask(unregisterFromPush);

export async function markOnboardingSeen() {
  await SecureStore.setItemAsync(ONBOARDING_KEY, 'true');
}

// Destino de un aviso según su tipo (`data.kind` lo pone el backend).
function hrefForNotification(data: Record<string, unknown>): Href | null {
  const eventId = typeof data.event_id === 'string' ? data.event_id : null;
  if (!eventId) return null;
  switch (data.kind) {
    case 'authority':
      // Una confirmación de otra autoridad abre el mapa y la ruta para acudir.
      return {
        pathname:
          data.status === 'confirmed'
            ? '/autoridad/incidencias/[incidenciaId]/confirmada'
            : '/autoridad/incidencias/[incidenciaId]',
        params: { incidenciaId: eventId },
      };
    case 'nearby':
      return { pathname: '/alertas/cercanas/[avisoId]', params: { avisoId: eventId } };
    case 'own':
      return { pathname: '/alertas/[alertaId]', params: { alertaId: eventId } };
    default:
      return null;
  }
}

// Montado en el navegador de cada perfil: registra el token, ofrece activar avisos una vez y
// abre la pantalla del aviso que el usuario tocó.
export function NotificationsGate() {
  const router = useRouter();
  const response = Notifications.useLastNotificationResponse();

  useEffect(() => {
    void (async () => {
      const { granted, canAskAgain } = await notificationPermission();
      if (granted) {
        await registerForPush().catch(() => undefined);
        return;
      }
      const seen = await SecureStore.getItemAsync(ONBOARDING_KEY);
      if (canAskAgain && !seen) router.push('/activar-avisos');
    })();
  }, [router]);

  useEffect(() => {
    const request = response?.notification.request;
    if (!request || request.identifier === lastOpenedNotification) return;
    lastOpenedNotification = request.identifier;
    const href = hrefForNotification(request.content.data ?? {});
    if (href) router.push(href, { withAnchor: true });
  }, [response, router]);

  return null;
}
