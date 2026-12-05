import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

import { Button } from './button';
import { ShieldIcon } from './icons';

type GuidedStartCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
};

const SHIELD_CIRCLE_SIZE = 40;
const SHIELD_HEIGHT = 22;
const SHIELD_STROKE = 2;

export function GuidedStartCard({
  eyebrow,
  title,
  description,
  actionLabel,
  onAction,
}: GuidedStartCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.identity}>
        <Text style={styles.eyebrow}>{eyebrow}</Text>
        <View style={styles.shield}>
          <ShieldIcon
            color={palette.signal[700]}
            size={SHIELD_HEIGHT}
            strokeWidth={SHIELD_STROKE}
          />
        </View>
      </View>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.description}>{description}</Text>
      <Button label={actionLabel} variant="secondary" onPress={onAction} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing[16],
    padding: spacing[20],
    borderRadius: radius.xxl,
    backgroundColor: palette.midnight[900],
  },
  identity: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { ...typography.overline12, color: palette.signal[100], flexShrink: 1 },
  shield: {
    width: SHIELD_CIRCLE_SIZE,
    height: SHIELD_CIRCLE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: palette.signal[100],
  },
  title: { ...typography.heading24, color: palette.neutral[0] },
  description: { ...typography.body14, color: palette.neutral[300] },
});
