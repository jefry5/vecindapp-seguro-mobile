import { Pressable, StyleSheet, Text, View } from 'react-native';

import { fontWeight, palette, radius, spacing, typography } from '@/shared/theme';

import { ShieldAlertIcon } from './icons';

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

const ICON_HOLDER_SIZE = 36;
const ICON_SIZE = 24;
const ICON_STROKE = 1.8;

const priorityColors = {
  high: {
    header: palette.danger[600],
    headerLabel: palette.neutral[0],
    iconHolder: palette.danger[50],
    action: palette.danger[600],
  },
  medium: {
    header: palette.attention[500],
    headerLabel: palette.neutral[900],
    iconHolder: palette.warning[50],
    action: palette.neutral[900],
  },
} as const satisfies Record<AlertCardPriority, object>;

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
    <Pressable
      accessible
      accessibilityRole={interactive ? 'button' : undefined}
      accessibilityLabel={[severityLabel, title, context, description, status].join('. ')}
      accessibilityHint={actionLabel}
      disabled={!interactive}
      onPress={onPress}
      style={styles.card}
    >
      <View style={[styles.header, { backgroundColor: colors.header }]}>
        <Text style={[styles.severity, { color: colors.headerLabel }]}>{severityLabel}</Text>
      </View>
      <View style={styles.body}>
        <View style={styles.main}>
          <View style={[styles.iconHolder, { backgroundColor: colors.iconHolder }]}>
            <ShieldAlertIcon
              color={palette.neutral[900]}
              size={ICON_SIZE}
              strokeWidth={ICON_STROKE}
            />
          </View>
          <View style={styles.copy}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>
              {context && <Text style={styles.context}>{`${context}\n`}</Text>}
              {description}
            </Text>
          </View>
          {interactive && <Text style={styles.chevron}>›</Text>}
        </View>
        <View style={styles.footer}>
          <Text style={styles.status}>{status}</Text>
          {actionLabel && (
            <Text style={[styles.action, { color: colors.action }]}>{`${actionLabel}  →`}</Text>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: radius[16],
    borderWidth: 1,
    borderColor: palette.neutral[200],
    backgroundColor: palette.neutral[0],
  },
  header: { paddingVertical: spacing[8], paddingHorizontal: spacing[16] },
  severity: typography.label14,
  body: { gap: spacing[12], padding: spacing[16] },
  main: { flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
  iconHolder: {
    width: ICON_HOLDER_SIZE,
    height: ICON_HOLDER_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius[12],
  },
  copy: { flex: 1, gap: spacing[4] },
  title: { ...typography.signalLabel16, color: palette.neutral[900] },
  description: { ...typography.signalBody13, color: palette.neutral[500] },
  context: { fontWeight: fontWeight.semiBold },
  chevron: { ...typography.heading20, color: palette.neutral[400] },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  status: { ...typography.caption12, color: palette.neutral[500], flexShrink: 1 },
  action: typography.label14,
});
