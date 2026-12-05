import { useFocusEffect } from 'expo-router';
import { setStatusBarStyle } from 'expo-status-bar';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { overlayColors, palette, radius, spacing, typography } from '@/shared/theme';

import { contentEntering } from './entering';
import { ArrowLeftIcon } from './icons';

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

type HeroMetricProps = { value: number; label: string; alert?: boolean };

// Cifra destacada dentro de la banda, como las del Tablero web. En rojo solo si hay algo pendiente.
export function HeroMetric({ value, label, alert = false }: HeroMetricProps) {
  return (
    <View accessible accessibilityLabel={`${value} ${label}`} style={styles.metric}>
      <Text style={[styles.metricValue, alert && styles.metricAlert]}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

type HeroStatusTone = 'positive' | 'attention' | 'critical';
type HeroStatusProps = { label: string; tone: HeroStatusTone };

const statusDotColors = {
  positive: palette.signal[500],
  attention: palette.attention[500],
  critical: palette.critical[500],
} as const satisfies Record<HeroStatusTone, string>;

// Estado breve con punto de color (p. ej. «Monitoreo activo»).
export function HeroStatus({ label, tone }: HeroStatusProps) {
  return (
    <View style={styles.status}>
      <View style={[styles.statusDot, { backgroundColor: statusDotColors[tone] }]} />
      <Text style={styles.statusLabel}>{label}</Text>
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
  },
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
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  statusLabel: { ...typography.signalLabel13, color: palette.neutral[0] },
});
