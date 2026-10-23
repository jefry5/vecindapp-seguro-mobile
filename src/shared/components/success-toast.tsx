import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

import { CheckIcon } from './icons';

type SuccessToastProps = {
  message: string;
};

const HEIGHT = 48;
const ICON_SIZE = 20;
const ICON_STROKE = 1.667;

export function SuccessToast({ message }: SuccessToastProps) {
  return (
    <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.toast}>
      <CheckIcon color={palette.success[600]} size={ICON_SIZE} strokeWidth={ICON_STROKE} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  toast: {
    minHeight: HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    paddingHorizontal: spacing[16],
    borderRadius: radius[12],
    borderWidth: 1,
    borderColor: palette.success[600],
    backgroundColor: palette.success[50],
  },
  message: { ...typography.body14, color: palette.success[600], flexShrink: 1 },
});
