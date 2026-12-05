import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, typography } from '@/shared/theme';

type AvatarProps = { name: string; size?: 'md' | 'lg' };

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('');
}

const SIZES = { md: 32, lg: 56 } as const;

// Iniciales en círculo; pensado para la banda azul marino (HeroHeader) y listas claras.
export function Avatar({ name, size = 'md' }: AvatarProps) {
  const dimension = SIZES[size];
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.avatar, { width: dimension, height: dimension }]}
    >
      <Text style={size === 'lg' ? styles.textLarge : styles.text}>{initials(name)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: palette.brand[100],
  },
  text: { ...typography.signalLabel12, color: palette.brand[700] },
  textLarge: { ...typography.heading20, color: palette.brand[700] },
});
