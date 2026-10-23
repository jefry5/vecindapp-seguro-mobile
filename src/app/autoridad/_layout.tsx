import { Stack } from 'expo-router';

// Al abrir la guía directamente, las pestañas quedan debajo para volver a ellas.
export const unstable_settings = { anchor: '(tabs)' };

export default function AuthorityLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
