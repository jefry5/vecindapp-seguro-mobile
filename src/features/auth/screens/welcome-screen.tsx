import { Redirect, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button, SignalStatus, TextLink } from '@/shared/components';
import { palette, radius, spacing, typography } from '@/shared/theme';

import { AuthLayout, FlexibleSpace } from '../components/auth-layout';
import { BrandMarkIcon, EmblemIcon } from '../components/icons';
import { useSignedInHome } from '../session/use-signed-in-home';

const BRAND_MARK_SIZE = 44;
const BRAND_MARK_ICON_SIZE = 22;
const EMBLEM_SIZE = 74;
const EMBLEM_ICON_SIZE = 40;

export function WelcomeScreen() {
  const router = useRouter();
  const signedInHome = useSignedInHome();

  if (signedInHome) return <Redirect href={signedInHome} />;

  return (
    <AuthLayout
      contentTopSpacing={spacing[48]}
      actions={
        <>
          <Button label="Crear una cuenta" onPress={() => router.push('/registro')} />
          <Button
            label="Iniciar sesión"
            variant="secondary"
            onPress={() => router.push('/iniciar-sesion')}
          />
          <TextLink
            label="Tengo invitación · Acceso de operador"
            weight="compact"
            onPress={() => router.push('/registro/operador')}
          />
          <Text style={styles.footnote}>El análisis de video se realiza fuera del celular.</Text>
        </>
      }
    >
      <View style={styles.brandLockup}>
        <View style={styles.brandMark}>
          <BrandMarkIcon color={palette.neutral[0]} size={BRAND_MARK_ICON_SIZE} />
        </View>
        <Text style={styles.wordmark}>VecindApp Seguro</Text>
      </View>
      <FlexibleSpace />
      <View style={styles.emblem}>
        <EmblemIcon color={palette.signal[700]} size={EMBLEM_ICON_SIZE} />
      </View>
      <Text accessibilityRole="header" style={styles.title}>
        Seguridad que permanece atenta.
      </Text>
      <Text style={styles.description}>
        Protección para negocios y alertas claras para quienes atienden incidencias.
      </Text>
      <FlexibleSpace />
      <SignalStatus label="Protección discreta y continua" level="normal" />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  brandLockup: { flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
  brandMark: {
    width: BRAND_MARK_SIZE,
    height: BRAND_MARK_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius[12],
    backgroundColor: palette.midnight[900],
  },
  wordmark: { ...typography.brandWordmark18, color: palette.midnight[900] },
  emblem: {
    width: EMBLEM_SIZE,
    height: EMBLEM_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius[24],
    backgroundColor: palette.signal[50],
  },
  title: { ...typography.display32, color: palette.midnight[900] },
  description: { ...typography.signalBody16Relaxed, color: palette.neutral[500] },
  footnote: { ...typography.signalBody12Relaxed, color: palette.neutral[500] },
});
