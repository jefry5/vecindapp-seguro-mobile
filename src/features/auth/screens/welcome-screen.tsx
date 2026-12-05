import { Redirect, useFocusEffect, useRouter } from 'expo-router';
import { setStatusBarStyle } from 'expo-status-bar';
import { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  FadeInUp,
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, heroEntering, TextLink } from '@/shared/components';
import {
  motion,
  overlayColors,
  palette,
  radius,
  shadows,
  spacing,
  typography,
} from '@/shared/theme';

import { BrandMarkIcon, EmblemIcon } from '../components/icons';
import { useSignedInHome } from '../session/use-signed-in-home';

const BRAND_MARK_SIZE = 44;
const BRAND_MARK_ICON_SIZE = 22;
const EMBLEM_SIZE = 84;
const EMBLEM_ICON_SIZE = 44;
const PULSE_MS = 2400;

const panelEntering = FadeInUp.delay(160)
  .duration(motion.slow)
  .easing(Easing.bezier(0.23, 1, 0.32, 1))
  .reduceMotion(ReduceMotion.System);

export function WelcomeScreen() {
  const router = useRouter();
  const signedInHome = useSignedInHome();
  const { top, bottom } = useSafeAreaInsets();

  useFocusEffect(() => {
    setStatusBarStyle('light');
    return () => setStatusBarStyle('dark');
  });

  if (signedInHome) return <Redirect href={signedInHome} />;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll} bounces={false}>
        {/* Marca sobre azul marino, el mismo tono de la barra lateral del panel web. */}
        <View style={[styles.hero, { paddingTop: top + spacing[24] }]}>
          <View style={styles.brandLockup}>
            <View style={styles.brandMark}>
              <BrandMarkIcon color={palette.brand[900]} size={BRAND_MARK_ICON_SIZE} />
            </View>
            <Text style={styles.wordmark}>VecindApp Seguro</Text>
          </View>
          <Animated.View entering={heroEntering(0)} style={styles.emblemWrap}>
            <PulseRing />
            <View style={styles.emblem}>
              <EmblemIcon color={palette.signal[500]} size={EMBLEM_ICON_SIZE} />
            </View>
          </Animated.View>
          <Animated.View entering={heroEntering(1)} style={styles.copy}>
            <Text accessibilityRole="header" style={styles.title}>
              Seguridad que permanece atenta.
            </Text>
            <Text style={styles.description}>
              Protección para negocios y alertas claras para quienes atienden incidencias.
            </Text>
          </Animated.View>
          <View style={styles.status}>
            <View style={styles.statusDot} />
            <Text style={styles.statusLabel}>Protección discreta y continua</Text>
          </View>
        </View>

        <Animated.View
          entering={panelEntering}
          style={[styles.panel, { paddingBottom: bottom + spacing[24] }]}
        >
          <Button label="Crear una cuenta" onPress={() => router.push('/registro')} />
          <Button
            label="Iniciar sesión"
            variant="secondary"
            onPress={() => router.push('/iniciar-sesion')}
          />
          <TextLink
            lead="¿Tienes invitación?"
            label="Acceso de operador"
            weight="compact"
            onPress={() => router.push('/registro/operador')}
          />
          <Text style={styles.footnote}>El análisis de video se realiza fuera del celular.</Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

// Onda que se expande desde el emblema: transmite «vigilancia activa». Con «reducir
// movimiento» activo queda quieta.
function PulseRing() {
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    if (reducedMotion) return;
    progress.set(
      withRepeat(withTiming(1, { duration: PULSE_MS, easing: Easing.out(Easing.quad) }), -1),
    );
  }, [progress, reducedMotion]);

  const ringStyle = useAnimatedStyle(() => ({
    opacity: 0.45 * (1 - progress.get()),
    transform: [{ scale: 1 + progress.get() * 0.6 }],
  }));

  return <Animated.View pointerEvents="none" style={[styles.ring, ringStyle]} />;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.brand[900] },
  scroll: { flexGrow: 1 },
  hero: {
    flexGrow: 1,
    gap: spacing[24],
    paddingHorizontal: spacing[28],
    paddingBottom: spacing[40],
  },
  brandLockup: { flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
  brandMark: {
    width: BRAND_MARK_SIZE,
    height: BRAND_MARK_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    backgroundColor: palette.neutral[0],
  },
  wordmark: { ...typography.brandWordmark18, color: palette.neutral[0] },
  emblemWrap: {
    width: EMBLEM_SIZE,
    height: EMBLEM_SIZE,
    marginTop: spacing[32],
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    ...StyleSheet.absoluteFill,
    borderRadius: EMBLEM_SIZE / 2,
    borderWidth: 2,
    borderColor: palette.signal[500],
  },
  emblem: {
    width: EMBLEM_SIZE,
    height: EMBLEM_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: EMBLEM_SIZE / 2,
    backgroundColor: overlayColors.signalGlow,
  },
  copy: { gap: spacing[12] },
  title: { ...typography.display32, color: palette.neutral[0] },
  description: { ...typography.signalBody16Relaxed, color: palette.neutral[300] },
  status: { flexDirection: 'row', alignItems: 'center', gap: spacing[8], marginTop: 'auto' },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: palette.signal[500] },
  statusLabel: { ...typography.signalLabel14, color: palette.signal[100] },
  // Panel claro que sube sobre la banda: agrupa las acciones.
  panel: {
    gap: spacing[12],
    paddingTop: spacing[28],
    paddingHorizontal: spacing[28],
    borderTopLeftRadius: radius.xxl * 1.5,
    borderTopRightRadius: radius.xxl * 1.5,
    borderCurve: 'continuous',
    backgroundColor: palette.neutral[50],
    ...shadows.overlay,
  },
  footnote: { ...typography.signalBody13Comfortable, color: palette.neutral[600] },
});
