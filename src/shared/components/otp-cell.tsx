import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, typography } from '@/shared/theme';

type OtpCellProps = {
  value?: string;
  focused?: boolean;
  accessibilityLabel?: string;
};

const WIDTH = 48;
const HEIGHT = 56;

export function OtpCell({ value = '', focused = false, accessibilityLabel }: OtpCellProps) {
  return (
    <View
      accessible
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ text: value }}
      style={[styles.cell, focused && styles.focused]}
    >
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cell: {
    width: WIDTH,
    height: HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: palette.neutral[200],
    backgroundColor: palette.neutral[0],
  },
  // Anillo exterior: el dígito no se desplaza al enfocar la celda.
  focused: { borderColor: palette.brand[600], boxShadow: `0px 0px 0px 3px ${palette.brand[100]}` },
  value: { ...typography.heading20, color: palette.midnight[900] },
});
