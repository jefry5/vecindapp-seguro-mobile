import { useFocusEffect } from 'expo-router';
import { setStatusBarStyle } from 'expo-status-bar';
import { useEffect, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { overlayColors, palette, radius, spacing, typography } from '@/shared/theme';

import { contentEntering } from './entering';
import { ArrowLeftIcon, ShieldIcon } from './icons';

type HeroHeaderProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  // Icono o avatar a la derecha del título.
  accessory?: ReactNode;
  // Contenido bajo el título dentro de la banda: cifras, estado, una acción.
  children?: ReactNode;
  onBack?: () => void;
  backLabel?: string;
};

// Banda azul marino (el color de la barra lateral del panel web) que abre las pantallas
// principales. Ocupa el ancho completo y se extiende bajo la barra de estado.
export function HeroHeader({
  title,
  subtitle,
  eyebrow,
  accessory,
  children,
  onBack,
  backLabel = 'Volver',
}: HeroHeaderProps) {
  const { top } = useSafeAreaInsets();

  // Sobre el azul marino la barra de estado va en claro; al salir se restaura la oscura.
  useFocusEffect(() => {
    setStatusBarStyle('light');
    return () => setStatusBarStyle('dark');
  });

  return (
    <View style={[styles.band, { paddingTop: top + (onBack ? spacing[12] : spacing[20]) }]}>
      <Watermark />
      {onBack && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={backLabel}
          onPress={onBack}
          style={({ pressed }) => [styles.back, pressed && styles.backPressed]}
        >
          <ArrowLeftIcon color={palette.neutral[0]} size={22} strokeWidth={2} />
        </Pressable>
      )}
      <View style={styles.titleRow}>
        <View style={styles.copy}>
          {eyebrow && <Text style={styles.eyebrow}>{eyebrow}</Text>}
          <Text accessibilityRole="header" style={styles.title}>
            {title}
          </Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
        {accessory}
      </View>
      {children && (
        <Animated.View entering={contentEntering} style={styles.content}>
          {children}
        </Animated.View>
      )}
    </View>
  );
}

// Escudo grande y tenue en la esquina: firma de marca que distingue la banda de un encabezado
// genérico. Es decorativo: no recibe toques ni lo lee el lector de pantalla.
function Watermark() {
  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.watermark}
    >
      <ShieldIcon color={palette.neutral[0]} size={WATERMARK_SIZE} strokeWidth={1.2} />
    </View>
  );
}

const WATERMARK_SIZE = 240;
const PULSE_MS = 1800;

// `value` nulo mientras carga: se muestra «—» en vez de un 0 que todavía no es cierto.
type HeroMetricProps = {
  value: number | null;
  label: string;
  alert?: boolean;
  icon?: ReactNode;
};

// Cifra destacada dentro de la banda, como las del Tablero web. En rojo solo si hay algo pendiente.
export function HeroMetric({ value, label, alert = false, icon }: HeroMetricProps) {
  return (
    <View
      accessible
      accessibilityLabel={value === null ? `${label}: cargando` : `${value} ${label}`}
      style={styles.metric}
    >
      <View style={styles.metricTop}>
        {/* La cifra real entra con un fundido al reemplazar el «—» de carga. */}
        <Animated.View
          key={value === null ? 'loading' : 'value'}
          entering={value === null ? undefined : contentEntering}
        >
          <Text style={[styles.metricValue, alert && styles.metricAlert]}>{value ?? '—'}</Text>
        </Animated.View>
        {icon && <View style={[styles.metricIcon, alert && styles.metricIconAlert]}>{icon}</View>}
      </View>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

type HeroStatusTone = 'positive' | 'attention' | 'critical';
// `live`: el punto late; solo para algo que ocurre ahora mismo (monitoreo en curso).
type HeroStatusProps = { label: string; tone: HeroStatusTone; live?: boolean };

const statusDotColors = {
  positive: palette.signal[500],
  attention: palette.attention[500],
  critical: palette.critical[500],
} as const satisfies Record<HeroStatusTone, string>;

// Estado breve con punto de color (p. ej. «Monitoreo activo»).
export function HeroStatus({ label, tone, live = false }: HeroStatusProps) {
  return (
    <View style={styles.status}>
      <View style={styles.dotWrap}>
        {live && <LivePulse color={statusDotColors[tone]} />}
        <View style={[styles.statusDot, { backgroundColor: statusDotColors[tone] }]} />
      </View>
      <Text style={styles.statusLabel}>{label}</Text>
    </View>
  );
}

// Onda que sale del punto «en vivo» (monitoreo activo). Quieta con «reducir movimiento».
function LivePulse({ color }: { color: string }) {
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    if (reducedMotion) return;
    progress.set(
      withRepeat(withTiming(1, { duration: PULSE_MS, easing: Easing.out(Easing.quad) }), -1),
    );
  }, [progress, reducedMotion]);

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: 0.6 * (1 - progress.get()),
    transform: [{ scale: 1 + progress.get() * 1.6 }],
  }));

  return <Animated.View style={[styles.pulse, { backgroundColor: color }, pulseStyle]} />;
}

// Esqueleto de la banda mientras llegan los datos: evita mostrar otra pantalla por un instante.
export function HeroSkeleton() {
  const { top } = useSafeAreaInsets();
  const reducedMotion = useReducedMotion();
  const glow = useSharedValue(0);

  useFocusEffect(() => {
    setStatusBarStyle('light');
    return () => setStatusBarStyle('dark');
  });

  useEffect(() => {
    if (reducedMotion) return;
    glow.set(withRepeat(withTiming(1, { duration: 900 }), -1, true));
  }, [glow, reducedMotion]);

  const blockStyle = useAnimatedStyle(() => ({ opacity: 0.5 + glow.get() * 0.5 }));

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Cargando"
      style={[styles.band, { paddingTop: top + spacing[20] }]}
    >
      <Watermark />
      <Animated.View style={[styles.skeletonGroup, blockStyle]}>
        <View style={[styles.skeletonBar, styles.skeletonShort]} />
        <View style={[styles.skeletonBar, styles.skeletonTitle]} />
        <View style={[styles.skeletonBar, styles.skeletonPill]} />
        <View style={styles.skeletonMetrics}>
          <View style={styles.skeletonMetric} />
          <View style={styles.skeletonMetric} />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  band: {
    gap: spacing[20],
    paddingHorizontal: spacing[24],
    paddingBottom: spacing[24],
    borderBottomLeftRadius: radius.xxl,
    borderBottomRightRadius: radius.xxl,
    borderCurve: 'continuous',
    backgroundColor: palette.brand[900],
    overflow: 'hidden',
  },
  watermark: { position: 'absolute', right: -56, top: -12, opacity: 0.05 },
  back: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -spacing[8],
    borderRadius: radius.pill,
  },
  backPressed: { backgroundColor: overlayColors.onDarkSurface },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing[16] },
  copy: { flex: 1, gap: spacing[6] },
  eyebrow: { ...typography.overline12, color: palette.signal[100] },
  title: { ...typography.heading24, color: palette.neutral[0] },
  subtitle: { ...typography.body14, color: palette.neutral[300] },
  content: { gap: spacing[12] },
  metric: {
    flex: 1,
    gap: spacing[2],
    padding: spacing[16],
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: overlayColors.onDarkBorder,
    backgroundColor: overlayColors.onDarkSurface,
  },
  metricTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  metricIcon: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: overlayColors.onDarkSurface,
  },
  metricIconAlert: { backgroundColor: overlayColors.criticalGlow },
  metricValue: { ...typography.metric28, color: palette.neutral[0] },
  metricAlert: { color: palette.critical[500] },
  metricLabel: { ...typography.signalBody13Comfortable, color: palette.neutral[300] },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing[8],
    paddingVertical: spacing[6],
    paddingHorizontal: spacing[12],
    borderRadius: radius.pill,
    backgroundColor: overlayColors.onDarkSurface,
  },
  dotWrap: { width: 8, height: 8, alignItems: 'center', justifyContent: 'center' },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  pulse: { position: 'absolute', width: 8, height: 8, borderRadius: 4 },
  skeletonGroup: { gap: spacing[12] },
  skeletonBar: {
    height: 14,
    borderRadius: radius.sm,
    backgroundColor: overlayColors.onDarkSurface,
  },
  skeletonShort: { width: '45%' },
  skeletonTitle: { width: '70%', height: 26 },
  skeletonPill: { width: 150, height: 30, borderRadius: radius.pill, marginTop: spacing[4] },
  skeletonMetrics: { flexDirection: 'row', gap: spacing[12], marginTop: spacing[8] },
  skeletonMetric: {
    flex: 1,
    height: 98,
    borderRadius: radius.xl,
    backgroundColor: overlayColors.onDarkSurface,
  },
  statusLabel: { ...typography.signalLabel13, color: palette.neutral[0] },
});
