import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

export function SignalsPanel({ signals }: { signals: string }) {
  return (
    <View accessible style={styles.panel}>
      <Text style={styles.title}>Señales detectadas</Text>
      <Text style={styles.description}>{signals}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    gap: spacing[4],
    padding: spacing[16],
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: palette.neutral[200],
    backgroundColor: palette.neutral[0],
  },
  title: { ...typography.label14, color: palette.neutral[900] },
  description: { ...typography.signalBody13Comfortable, color: palette.neutral[600] },
});
