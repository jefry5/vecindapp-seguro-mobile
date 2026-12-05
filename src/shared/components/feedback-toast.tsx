import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { fontFamily, palette, radius, shadows, sizes, spacing, typography } from '@/shared/theme';

import { toastEntering } from './entering';
import { CloseIcon } from './icons';

export type FeedbackToastTone = 'error' | 'warning';

type FeedbackToastProps = {
  title: string;
  description: string;
  tone: FeedbackToastTone;
  onDismiss: () => void;
  dismissLabel?: string;
};

const ICON_SIZE = 28;
const DISMISS_SIZE = 44;
const DISMISS_ICON_SIZE = 22;
const DISMISS_STROKE = 1.667;

const toneColors = {
  error: { background: palette.danger[50], foreground: palette.danger[600] },
  warning: { background: palette.warning[50], foreground: palette.warning[600] },
} as const satisfies Record<FeedbackToastTone, { background: string; foreground: string }>;

export function FeedbackToast({
  title,
  description,
  tone,
  onDismiss,
  dismissLabel = 'Cerrar aviso',
}: FeedbackToastProps) {
  const { background, foreground } = toneColors[tone];
  return (
    <Animated.View
      entering={toastEntering}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[styles.toast, { backgroundColor: background, borderColor: foreground }]}
    >
      <View style={[styles.icon, { backgroundColor: foreground }]}>
        <Text style={styles.iconGlyph}>!</Text>
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: foreground }]}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={dismissLabel}
        hitSlop={(sizes.minTouchTarget - DISMISS_SIZE) / 2}
        onPress={onDismiss}
        style={styles.dismiss}
      >
        <CloseIcon color={foreground} size={DISMISS_ICON_SIZE} strokeWidth={DISMISS_STROKE} />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing[12],
    padding: spacing[16],
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
    ...shadows.raised,
  },
  icon: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconGlyph: {
    ...typography.body16,
    lineHeight: undefined,
    fontFamily: fontFamily.bold,
    color: palette.neutral[0],
  },
  content: { flex: 1, gap: spacing[4] },
  title: { ...typography.signalLabel15, lineHeight: typography.body14.lineHeight },
  description: { ...typography.body14, color: palette.neutral[700] },
  dismiss: {
    width: DISMISS_SIZE,
    height: DISMISS_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
