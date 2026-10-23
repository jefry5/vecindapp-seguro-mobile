import { Stack } from 'expo-router';

import { palette } from '@/shared/theme';

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: palette.neutral[50] } }}
    >
      <Stack.Screen name="registro/negocio/listo" options={{ gestureEnabled: false }} />
    </Stack>
  );
}
