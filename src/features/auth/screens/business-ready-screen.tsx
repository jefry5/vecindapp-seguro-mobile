import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CheckIcon, ResultState } from '@/shared/components';
import { palette, spacing, typography } from '@/shared/theme';

const ICON_SIZE = 24;
const ICON_STROKE = 2.2;
// Tiempo de la transición automática del prototipo de Figma.
const REDIRECT_DELAY_MS = 2500;

export function BusinessReadyScreen() {
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => router.dismissTo('/inicio'), REDIRECT_DELAY_MS);
    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
      <View style={styles.content}>
        <ResultState
          tone="success"
          title="¡Tu negocio está listo!"
          description="Registramos tu negocio y guardamos su ubicación correctamente."
          icon={
            <CheckIcon color={palette.success[600]} size={ICON_SIZE} strokeWidth={ICON_STROKE} />
          }
        />
        <Text accessibilityLiveRegion="polite" style={styles.hint}>
          Entrando a tu negocio…
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.neutral[50] },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing[32],
    paddingHorizontal: spacing[28],
    paddingBottom: spacing[24],
  },
  hint: { ...typography.body14, color: palette.neutral[500] },
});
