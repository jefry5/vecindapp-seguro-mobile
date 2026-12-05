import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

import { ShieldIcon } from './icons';

type InfoBannerProps = {
  title: string;
  description: string;
};

const ICON_BOX_SIZE = 32;
const ICON_SIZE = 16;
const CONTENT_GAP = 3;

export function InfoBanner({ title, description }: InfoBannerProps) {
  return (
    <View accessible accessibilityLabel={`${title}. ${description}`} style={styles.banner}>
      <View style={styles.iconBox}>
        <ShieldIcon color={palette.brand[900]} size={ICON_SIZE} strokeWidth={2} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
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
    borderColor: palette.brand[100],
    backgroundColor: palette.brand[50],
  },
  iconBox: {
    width: ICON_BOX_SIZE,
    height: ICON_BOX_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    borderCurve: 'continuous',
    backgroundColor: palette.neutral[0],
  },
  content: { flex: 1, gap: CONTENT_GAP },
  title: { ...typography.signalLabel14Comfortable, color: palette.brand[800] },
  description: { ...typography.signalBody13Comfortable, color: palette.neutral[700] },
});
