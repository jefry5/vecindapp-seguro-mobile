import { Stack } from 'expo-router';

import { RoleGate } from '@/features/auth';
import { EventSync } from '@/features/events';
import { NotificationsGate } from '@/features/notifications';

// Al abrir la guía directamente, las pestañas quedan debajo para volver a ellas.
export const unstable_settings = { anchor: '(tabs)' };

export default function AuthorityLayout() {
  return (
    <RoleGate role="autoridad">
      <EventSync />
      <NotificationsGate />
      <Stack screenOptions={{ headerShown: false }} />
    </RoleGate>
  );
}
