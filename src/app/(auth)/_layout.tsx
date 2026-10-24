import { Stack } from 'expo-router';

import { palette } from '@/shared/theme';

// Al cerrar sesión, la bienvenida queda debajo del inicio de sesión para poder volver a ella.
export const unstable_settings = { anchor: 'index' };

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: palette.neutral[50] } }}
    >
      <Stack.Screen name="registro/negocio/listo" options={{ gestureEnabled: false }} />
    </Stack>
  );
}
