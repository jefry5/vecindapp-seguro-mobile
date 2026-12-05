import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';

import { palette, sizes, typography } from '@/shared/theme';

export type TextLinkWeight = 'semiBold' | 'medium' | 'compact' | 'compactComfortable';

type TextLinkProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  // Texto previo que no es parte del enlace, p. ej. «¿Primera vez?» antes de «Crear cuenta».
  lead?: string;
  weight?: TextLinkWeight;
};

const HEIGHT = 44;

const labelStyles = {
  semiBold: typography.signalLabel14Relaxed,
  medium: typography.signalLabel14RelaxedMedium,
  compact: typography.signalLabel13,
  compactComfortable: typography.signalLabel13Comfortable,
} as const satisfies Record<TextLinkWeight, object>;

export function TextLink({ label, lead, weight = 'semiBold', ...pressableProps }: TextLinkProps) {
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={lead ? `${lead} ${label}` : label}
      hitSlop={(sizes.minTouchTarget - HEIGHT) / 2}
      style={styles.link}
      {...pressableProps}
    >
      {({ pressed }) => (
        <Text style={[labelStyles[weight], pressed ? styles.labelPressed : styles.label]}>
          {lead && <Text style={styles.lead}>{`${lead} `}</Text>}
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  link: { minHeight: HEIGHT, justifyContent: 'center', alignSelf: 'stretch' },
  label: { color: palette.brand[600] },
  labelPressed: { color: palette.brand[800] },
  lead: { fontFamily: typography.body14.fontFamily, color: palette.neutral[600] },
});
