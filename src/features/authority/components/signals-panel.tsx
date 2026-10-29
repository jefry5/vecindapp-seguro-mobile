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
    padding: spacing[12],
    borderRadius: radius[16],
    backgroundColor: palette.neutral[0],
  },
  title: { ...typography.label14, color: palette.neutral[900] },
  description: { ...typography.caption12, color: palette.neutral[500] },
});
