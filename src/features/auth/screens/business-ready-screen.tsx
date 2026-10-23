import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { palette, spacing, typography } from '@/shared/theme';

import { ResultMessage } from '../components/result-message';

export function BusinessReadyScreen() {
  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.screen}>
      <View style={styles.content}>
        <ResultMessage
          title="¡Tu negocio está listo!"
          description="Registramos tu negocio y guardamos su ubicación correctamente."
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
