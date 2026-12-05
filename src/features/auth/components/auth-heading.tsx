import { StyleSheet, Text } from 'react-native';

import { palette, typography } from '@/shared/theme';

type AuthHeadingProps = {
  title: string;
  description: string;
  eyebrow?: string;
};

export function AuthHeading({ title, description, eyebrow }: AuthHeadingProps) {
  return (
    <>
      {eyebrow && <Text style={styles.eyebrow}>{eyebrow}</Text>}
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.description}>{description}</Text>
    </>
  );
}

const styles = StyleSheet.create({
  eyebrow: { ...typography.signalLabel12Relaxed, color: palette.signal[700] },
  title: { ...typography.signalHeading29, color: palette.midnight[900] },
  description: { ...typography.signalBody15Relaxed, color: palette.neutral[600] },
});
