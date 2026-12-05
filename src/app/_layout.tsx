import {
  PublicSans_400Regular,
  PublicSans_500Medium,
  PublicSans_600SemiBold,
  PublicSans_700Bold,
  useFonts,
} from '@expo-google-fonts/public-sans';
import { Stack } from 'expo-router';
import { setStatusBarStyle } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { useSessionRestoration } from '@/features/auth';

// Barra de estado oscura por defecto (tema claro); las pantallas con banda azul marino la
// cambian a clara mientras están enfocadas (HeroHeader, bienvenida).
setStatusBarStyle('dark');

export default function RootLayout() {
  useSessionRestoration();
  const [fontsLoaded, fontError] = useFonts({
    PublicSans_400Regular,
    PublicSans_500Medium,
    PublicSans_600SemiBold,
    PublicSans_700Bold,
  });

  // Sin la fuente el texto saltaría de familia al cargarla; si falla se sigue con la del sistema.
  if (!fontsLoaded && !fontError) return null;

  return (
    <GestureHandlerRootView style={styles.root}>
      <Stack screenOptions={{ headerShown: false }} />
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
