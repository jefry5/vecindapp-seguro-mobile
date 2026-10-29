import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette, spacing, typography } from '@/shared/theme';

import { ArrowLeftIcon } from './icons';

type BackHeaderProps = {
  title: string;
  onBack: () => void;
  backLabel?: string;
};

const HEIGHT = 44;
const ICON_BOX_WIDTH = 24;
const ICON_SIZE = 24;
const ICON_STROKE = 1.8;

export function BackHeader({ title, onBack, backLabel = 'Volver' }: BackHeaderProps) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={backLabel}
        hitSlop={{ left: (HEIGHT - ICON_BOX_WIDTH) / 2, right: (HEIGHT - ICON_BOX_WIDTH) / 2 }}
        onPress={onBack}
        style={styles.back}
      >
        <ArrowLeftIcon color={palette.brand[900]} size={ICON_SIZE} strokeWidth={ICON_STROKE} />
      </Pressable>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: HEIGHT, flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
  back: { width: ICON_BOX_WIDTH, height: HEIGHT, alignItems: 'center', justifyContent: 'center' },
  title: { ...typography.signalLabel13Relaxed, color: palette.brand[900], flexShrink: 1 },
});
