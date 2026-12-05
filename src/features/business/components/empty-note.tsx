import { StyleSheet, Text, View } from 'react-native';

import { CheckIcon } from '@/shared/components';
import { palette, radius, spacing, typography } from '@/shared/theme';

const ICON_BOX_SIZE = 32;

// Vacío dentro de una sección: discreto, sin ocupar la pantalla como un ResultState.
export function EmptyNote({ message }: { message: string }) {
  return (
    <View style={styles.note}>
      <View style={styles.iconBox}>
        <CheckIcon color={palette.signal[700]} size={18} strokeWidth={2} />
      </View>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  note: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    padding: spacing[16],
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: palette.neutral[300],
    backgroundColor: palette.neutral[0],
  },
  iconBox: {
    width: ICON_BOX_SIZE,
    height: ICON_BOX_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: palette.signal[50],
  },
  message: { ...typography.body14, color: palette.neutral[700], flex: 1 },
});
