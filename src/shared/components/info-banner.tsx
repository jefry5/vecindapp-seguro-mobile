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
    borderRadius: radius[14],
    backgroundColor: palette.brand[50],
  },
  iconBox: {
    width: ICON_BOX_SIZE,
    height: ICON_BOX_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius[12],
    backgroundColor: palette.neutral[100],
  },
  content: { flex: 1, gap: CONTENT_GAP },
  title: { ...typography.signalLabel12, color: palette.brand[800] },
  description: { ...typography.signalBody11, color: palette.neutral[600] },
});
