import { Stack } from 'expo-router';

// Al llegar desde otra pestaña, la lista de la pestaña queda debajo para volver a ella.
export const unstable_settings = { anchor: 'index' };

export default function TabStackLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
