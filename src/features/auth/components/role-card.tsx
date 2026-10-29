import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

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
    <Pressable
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
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: MIN_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    padding: spacing[16],
    borderRadius: radius[16],
  },
  cardSelected: {
    backgroundColor: palette.signal[50],
    borderWidth: 1.5,
    borderColor: palette.signal[700],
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
    borderRadius: radius[12],
  },
  iconBoxSelected: { backgroundColor: palette.signal[100] },
  iconBoxIdle: { backgroundColor: palette.neutral[100] },
  copy: { flex: 1, gap: spacing[6] },
  title: { ...typography.signalLabel16, color: palette.midnight[900] },
  description: { ...typography.signalBody13, color: palette.neutral[500] },
  radio: {
    width: RADIO_SIZE,
    height: RADIO_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: palette.neutral[0],
  },
  radioSelected: { borderWidth: 2, borderColor: palette.signal[700] },
  radioIdle: { borderWidth: 1.5, borderColor: palette.neutral[300] },
  radioDot: {
    width: RADIO_DOT_SIZE,
    height: RADIO_DOT_SIZE,
    borderRadius: radius.pill,
    backgroundColor: palette.signal[700],
  },
});
