import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { useSessionRestoration } from '@/features/auth';

export default function RootLayout() {
  useSessionRestoration();

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <StatusBar style="auto" />
    </>
  );
}
