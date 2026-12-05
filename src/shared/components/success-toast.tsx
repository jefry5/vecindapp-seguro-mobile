import * as Haptics from 'expo-haptics';
import { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated from 'react-native-reanimated';

import { palette, radius, shadows, spacing, typography } from '@/shared/theme';

import { toastEntering } from './entering';
import { CheckIcon } from './icons';

type SuccessToastProps = {
  message: string;
};

const HEIGHT = 48;
const ICON_SIZE = 20;
const ICON_STROKE = 1.667;

export function SuccessToast({ message }: SuccessToastProps) {
  // Confirma con el tacto el resultado de la acción, en el mismo momento en que aparece el aviso.
  useEffect(() => {
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, []);

  return (
    <Animated.View
      entering={toastEntering}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={styles.toast}
    >
      <CheckIcon color={palette.success[600]} size={ICON_SIZE} strokeWidth={ICON_STROKE} />
      <Text style={styles.message}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    minHeight: HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    paddingHorizontal: spacing[16],
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: palette.success[600],
    backgroundColor: palette.success[50],
    ...shadows.raised,
  },
  message: { ...typography.label14, color: palette.success[800], flexShrink: 1 },
});
