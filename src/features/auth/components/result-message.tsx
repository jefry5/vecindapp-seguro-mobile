import { StyleSheet, Text, View } from 'react-native';

import { CheckIcon } from '@/shared/components';
import { palette, radius, spacing, typography } from '@/shared/theme';

type ResultMessageProps = {
  title: string;
  description: string;
};

const ICON_CIRCLE_SIZE = 72;
const ICON_SIZE = 24;
const ICON_STROKE = 2.2;

export function ResultMessage({ title, description }: ResultMessageProps) {
  return (
    <View style={styles.result}>
      <View style={styles.iconCircle}>
        <CheckIcon color={palette.success[600]} size={ICON_SIZE} strokeWidth={ICON_STROKE} />
      </View>
      <View style={styles.copy}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  result: { gap: spacing[24] },
  iconCircle: {
    width: ICON_CIRCLE_SIZE,
    height: ICON_CIRCLE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: palette.success[50],
  },
  copy: { gap: spacing[12] },
  title: { ...typography.heading24, color: palette.midnight[900] },
  description: { ...typography.body14, color: palette.neutral[500] },
});
