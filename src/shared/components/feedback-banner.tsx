import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { fontFamily, palette, radius, spacing, typography } from '@/shared/theme';

import { messageEntering } from './entering';

export type FeedbackBannerTone = 'info' | 'error' | 'warning' | 'success';

type FeedbackBannerProps = {
  title: string;
  description: string;
  tone: FeedbackBannerTone;
};

const ICON_SIZE = 28;
const CONTENT_GAP = 3;

const tones = {
  info: {
    glyph: 'i',
    background: palette.brand[50],
    border: palette.brand[200],
    iconBackground: palette.brand[100],
    icon: palette.brand[600],
    title: palette.brand[800],
  },
  error: {
    glyph: '!',
    background: palette.danger[50],
    border: palette.danger[200],
    iconBackground: palette.danger[100],
    icon: palette.danger[500],
    title: palette.danger[800],
  },
  warning: {
    glyph: '!',
    background: palette.warning[50],
    border: palette.warning[200],
    iconBackground: palette.warning[100],
    icon: palette.warning[500],
    title: palette.warning[800],
  },
  success: {
    glyph: '✓',
    background: palette.success[50],
    border: palette.success[200],
    iconBackground: palette.success[100],
    icon: palette.success[500],
    title: palette.success[800],
  },
} as const;

export function FeedbackBanner({ title, description, tone }: FeedbackBannerProps) {
  const colors = tones[tone];
  return (
    <Animated.View
      entering={messageEntering}
      accessible
      accessibilityRole={tone === 'error' || tone === 'warning' ? 'alert' : undefined}
      accessibilityLabel={`${title}. ${description}`}
      style={[styles.banner, { backgroundColor: colors.background, borderColor: colors.border }]}
    >
      <View style={[styles.icon, { backgroundColor: colors.iconBackground }]}>
        <Text style={[styles.glyph, { color: colors.icon }]}>{colors.glyph}</Text>
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.title }]}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    gap: spacing[10],
    padding: spacing[14],
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
  },
  icon: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
  },
  glyph: { ...typography.signalLabel13, lineHeight: undefined, fontFamily: fontFamily.bold },
  content: { flex: 1, gap: CONTENT_GAP },
  title: typography.signalLabel14Comfortable,
  description: { ...typography.signalBody13Comfortable, color: palette.neutral[700] },
});
