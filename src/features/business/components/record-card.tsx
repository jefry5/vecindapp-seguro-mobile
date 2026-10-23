import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

export type RecordCardTone = 'neutral' | 'selected' | 'unavailable';

type RecordCardProps = {
  title: string;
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
    border: palette.neutral[100],
    iconHolder: palette.success[50],
    badge: palette.neutral[50],
    badgeLabel: palette.neutral[500],
  },
  selected: {
    border: palette.brand[100],
    iconHolder: palette.success[50],
    badge: palette.brand[50],
    badgeLabel: palette.brand[600],
  },
  unavailable: {
    border: palette.neutral[100],
    iconHolder: palette.neutral[100],
    badge: palette.neutral[50],
    badgeLabel: palette.neutral[500],
  },
} as const satisfies Record<RecordCardTone, object>;

export function RecordCard({
  title,
  description,
  icon,
  badge,
  tone = 'neutral',
  onPress,
  showChevron = !!onPress,
}: RecordCardProps) {
  const colors = toneColors[tone];
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${title}. ${description}. ${badge}`}
      accessibilityState={tone === 'selected' ? { selected: true } : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={[styles.card, { borderColor: colors.border }]}
    >
      <View style={styles.main}>
        <View style={[styles.iconHolder, { backgroundColor: colors.iconHolder }]}>{icon}</View>
        <View style={styles.copy}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
        {showChevron && <Text style={styles.chevron}>›</Text>}
      </View>
      <View style={[styles.badge, { backgroundColor: colors.badge }]}>
        <Text style={[styles.badgeLabel, { color: colors.badgeLabel }]}>{badge}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing[12],
    padding: spacing[16],
    borderRadius: radius[24],
    borderWidth: 1,
    backgroundColor: palette.neutral[0],
  },
  main: { flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
  iconHolder: {
    width: ICON_HOLDER_SIZE,
    height: ICON_HOLDER_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius[12],
  },
  copy: { flex: 1, gap: spacing[4] },
  title: { ...typography.label14, color: palette.neutral[900] },
  description: { ...typography.caption12, color: palette.neutral[500] },
  chevron: { ...typography.heading20, color: palette.neutral[400] },
  badge: { alignSelf: 'flex-start', padding: spacing[8], borderRadius: radius[8] },
  badgeLabel: typography.caption12,
});
