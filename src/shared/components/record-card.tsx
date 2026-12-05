import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { fontFamily, palette, radius, shadows, spacing, typography } from '@/shared/theme';

import { ChevronRightIcon } from './icons';
import { PressableScale } from './pressable-scale';

export type RecordCardTone = 'neutral' | 'selected' | 'pending' | 'positive' | 'unavailable';

type RecordCardProps = {
  title: string;
  // Primera línea destacada de la descripción, como «Tu negocio».
  context?: string;
  description: string;
  icon: ReactNode;
  badge: string;
  tone?: RecordCardTone;
  showChevron?: boolean;
  onPress?: () => void;
};

const ICON_HOLDER_SIZE = 40;

const toneColors = {
  neutral: {
    border: palette.neutral[200],
    iconHolder: palette.success[50],
    badge: palette.neutral[100],
    badgeLabel: palette.neutral[500],
  },
  selected: {
    border: palette.brand[600],
    iconHolder: palette.brand[50],
    badge: palette.brand[50],
    badgeLabel: palette.brand[700],
  },
  pending: {
    border: palette.neutral[200],
    iconHolder: palette.brand[50],
    badge: palette.brand[50],
    badgeLabel: palette.brand[700],
  },
  positive: {
    border: palette.neutral[200],
    iconHolder: palette.success[50],
    badge: palette.success[50],
    badgeLabel: palette.signal[700],
  },
  unavailable: {
    border: palette.neutral[200],
    iconHolder: palette.neutral[100],
    badge: palette.neutral[100],
    badgeLabel: palette.neutral[600],
  },
} as const satisfies Record<RecordCardTone, object>;

export function RecordCard({
  title,
  context,
  description,
  icon,
  badge,
  tone = 'neutral',
  onPress,
  showChevron = !!onPress,
}: RecordCardProps) {
  const colors = toneColors[tone];
  return (
    <PressableScale
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={[title, context, description, badge].filter(Boolean).join('. ')}
      accessibilityState={tone === 'selected' ? { selected: true } : undefined}
      disabled={!onPress}
      onPress={onPress}
      scaleTo={onPress ? undefined : 1}
      style={({ pressed }) => [
        styles.card,
        { borderColor: colors.border },
        tone === 'selected' && styles.selectedCard,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.main}>
        <View style={[styles.iconHolder, { backgroundColor: colors.iconHolder }]}>{icon}</View>
        <View style={styles.copy}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>
            {context && <Text style={styles.context}>{`${context}\n`}</Text>}
            {description}
          </Text>
          {/* Insignia junto al texto, no en una fila propia: la tarjeta queda más compacta. */}
          <View style={[styles.badge, { backgroundColor: colors.badge }]}>
            <Text style={[styles.badgeLabel, { color: colors.badgeLabel }]}>{badge}</Text>
          </View>
        </View>
        {showChevron && <ChevronRightIcon color={palette.neutral[400]} size={20} strokeWidth={2} />}
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing[12],
    padding: spacing[16],
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
    backgroundColor: palette.neutral[0],
    ...shadows.elevation01,
  },
  selectedCard: { borderWidth: 1.5, backgroundColor: palette.brand[50] },
  cardPressed: { backgroundColor: palette.neutral[50] },
  main: { flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
  iconHolder: {
    width: ICON_HOLDER_SIZE,
    height: ICON_HOLDER_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.lg,
    borderCurve: 'continuous',
  },
  copy: { flex: 1, gap: spacing[6] },
  title: { ...typography.signalLabel15, color: palette.neutral[900] },
  description: { ...typography.signalBody13, color: palette.neutral[600] },
  context: { fontFamily: fontFamily.semiBold, color: palette.neutral[700] },
  badge: {
    alignSelf: 'flex-start',
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[10],
    borderRadius: radius.pill,
  },
  badgeLabel: typography.signalLabel12Comfortable,
});
