import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '@/shared/components';
import { palette, radius, shadows, spacing, typography } from '@/shared/theme';

type RoleCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  selected: boolean;
  onSelect: () => void;
};

const ICON_BOX_SIZE = 44;
const RADIO_SIZE = 20;
const RADIO_DOT_SIZE = 10;
const MIN_HEIGHT = 120;

export function RoleCard({ title, description, icon, selected, onSelect }: RoleCardProps) {
  return (
    <PressableScale
      accessibilityRole="radio"
      accessibilityLabel={`${title}. ${description}`}
      accessibilityState={{ checked: selected }}
      onPress={onSelect}
      style={[styles.card, selected ? styles.cardSelected : styles.cardIdle]}
    >
      <View style={[styles.iconBox, selected ? styles.iconBoxSelected : styles.iconBoxIdle]}>
        {icon}
      </View>
      <View style={styles.copy}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
      <View style={[styles.radio, selected ? styles.radioSelected : styles.radioIdle]}>
        {selected && <View style={styles.radioDot} />}
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: MIN_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    padding: spacing[16],
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    ...shadows.elevation01,
  },
  cardSelected: {
    backgroundColor: palette.brand[50],
    borderWidth: 1.5,
    borderColor: palette.brand[600],
  },
  cardIdle: {
    backgroundColor: palette.neutral[0],
    borderWidth: 1,
    borderColor: palette.neutral[200],
  },
  iconBox: {
    width: ICON_BOX_SIZE,
    height: ICON_BOX_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.lg,
    borderCurve: 'continuous',
  },
  iconBoxSelected: { backgroundColor: palette.brand[100] },
  iconBoxIdle: { backgroundColor: palette.neutral[100] },
  copy: { flex: 1, gap: spacing[6] },
  title: { ...typography.signalLabel16, color: palette.midnight[900] },
  description: { ...typography.signalBody13, color: palette.neutral[600] },
  radio: {
    width: RADIO_SIZE,
    height: RADIO_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: palette.neutral[0],
  },
  radioSelected: { borderWidth: 2, borderColor: palette.brand[600] },
  radioIdle: { borderWidth: 1.5, borderColor: palette.neutral[300] },
  radioDot: {
    width: RADIO_DOT_SIZE,
    height: RADIO_DOT_SIZE,
    borderRadius: radius.pill,
    backgroundColor: palette.brand[600],
  },
});
