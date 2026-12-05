import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

import { ShieldIcon } from './icons';

type BrandHeaderProps = {
  subtitle: string;
};

const TILE_SIZE = 40;
const SHIELD_HEIGHT = 22;
const SHIELD_STROKE = 2;

export function BrandHeader({ subtitle }: BrandHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.tile}>
        <ShieldIcon
          color={palette.midnight[900]}
          size={SHIELD_HEIGHT}
          strokeWidth={SHIELD_STROKE}
        />
      </View>
      <View style={styles.copy}>
        <Text style={styles.name}>VecindApp Seguro</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
  tile: {
    width: TILE_SIZE,
    height: TILE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    backgroundColor: palette.brand[50],
  },
  copy: { flex: 1, gap: spacing[4] },
  name: { ...typography.signalLabel15, color: palette.neutral[900] },
  subtitle: { ...typography.caption12, color: palette.neutral[500] },
});
