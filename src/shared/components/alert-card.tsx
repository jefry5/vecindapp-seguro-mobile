import { StyleSheet, Text, View } from 'react-native';

import { fontFamily, palette, radius, shadows, spacing, typography } from '@/shared/theme';

import { ChevronRightIcon, ShieldAlertIcon } from './icons';
import { PressableScale } from './pressable-scale';

export type AlertCardPriority = 'high' | 'medium';

type AlertCardProps = {
  priority: AlertCardPriority;
  severityLabel: string;
  title: string;
  // Primera línea destacada de la descripción, como «Tu negocio».
  context?: string;
  description: string;
  status: string;
  // Sin acción, la tarjeta es una vista previa estática (p. ej. el ejemplo del permiso de avisos).
  actionLabel?: string;
  onPress?: () => void;
};

const ICON_HOLDER_SIZE = 40;
const ICON_SIZE = 22;
const ICON_STROKE = 1.8;
const ACCENT_WIDTH = 4;
const DOT_SIZE = 6;

const priorityColors = {
  high: {
    accent: palette.danger[600],
    badgeBackground: palette.danger[50],
    badgeLabel: palette.danger[600],
    iconHolder: palette.danger[50],
    icon: palette.danger[600],
    action: palette.danger[600],
  },
  medium: {
    accent: palette.attention[500],
    badgeBackground: palette.warning[50],
    badgeLabel: palette.warning[600],
    iconHolder: palette.warning[50],
    icon: palette.warning[600],
    action: palette.brand[700],
  },
} as const satisfies Record<AlertCardPriority, object>;

// Franja lateral de severidad + insignia, el mismo triaje visual de la bandeja del panel web.
export function AlertCard({
  priority,
  severityLabel,
  title,
  context,
  description,
  status,
  actionLabel,
  onPress,
}: AlertCardProps) {
  const colors = priorityColors[priority];
  const interactive = !!onPress;
  return (
    <PressableScale
      accessible
      accessibilityRole={interactive ? 'button' : undefined}
      accessibilityLabel={[severityLabel, title, context, description, status].join('. ')}
      accessibilityHint={actionLabel}
      disabled={!interactive}
      onPress={onPress}
      scaleTo={interactive ? undefined : 1}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={[styles.accent, { backgroundColor: colors.accent }]} />
      <View style={styles.body}>
        <View style={styles.topRow}>
          <View style={[styles.badge, { backgroundColor: colors.badgeBackground }]}>
            <View style={[styles.dot, { backgroundColor: colors.badgeLabel }]} />
            <Text style={[styles.badgeLabel, { color: colors.badgeLabel }]}>{severityLabel}</Text>
          </View>
          <Text style={styles.status}>{status}</Text>
        </View>
        <View style={styles.main}>
          <View style={[styles.iconHolder, { backgroundColor: colors.iconHolder }]}>
            <ShieldAlertIcon color={colors.icon} size={ICON_SIZE} strokeWidth={ICON_STROKE} />
          </View>
          <View style={styles.copy}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>
              {context && (
                <Text style={styles.context}>{`${context}
`}</Text>
              )}
              {description}
            </Text>
          </View>
          {interactive && !actionLabel && (
            <ChevronRightIcon color={palette.neutral[400]} size={20} strokeWidth={2} />
          )}
        </View>
        {actionLabel && (
          <View style={styles.footer}>
            <Text style={[styles.action, { color: colors.action }]}>{actionLabel}</Text>
            <ChevronRightIcon color={colors.action} size={18} strokeWidth={2.2} />
          </View>
        )}
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    overflow: 'hidden',
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: palette.neutral[200],
    backgroundColor: palette.neutral[0],
    ...shadows.elevation01,
  },
  cardPressed: { backgroundColor: palette.neutral[50] },
  accent: { width: ACCENT_WIDTH },
  body: { flex: 1, gap: spacing[12], padding: spacing[16] },
  // Insignia y estado comparten fila; si no caben, el estado baja entero (nunca se recorta).
  topRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: spacing[12],
    rowGap: spacing[6],
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[6],
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[10],
    borderRadius: radius.pill,
  },
  dot: { width: DOT_SIZE, height: DOT_SIZE, borderRadius: DOT_SIZE / 2 },
  badgeLabel: typography.signalLabel12Comfortable,
  main: { flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
  iconHolder: {
    width: ICON_HOLDER_SIZE,
    height: ICON_HOLDER_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.lg,
    borderCurve: 'continuous',
  },
  copy: { flex: 1, gap: spacing[4] },
  title: { ...typography.signalLabel16, color: palette.neutral[900] },
  description: { ...typography.signalBody13, color: palette.neutral[600] },
  context: { fontFamily: fontFamily.semiBold, color: palette.neutral[700] },
  status: { ...typography.caption12, color: palette.neutral[500], flexShrink: 1 },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: spacing[4],
    paddingTop: spacing[12],
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.neutral[200],
  },
  action: typography.label14,
});
