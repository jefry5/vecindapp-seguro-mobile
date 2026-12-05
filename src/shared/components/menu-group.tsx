import { Children, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

import { ChevronRightIcon } from './icons';
import { PressableScale } from './pressable-scale';

type MenuGroupProps = { title?: string; children: ReactNode };

// Lista agrupada (estilo ajustes): las opciones comparten una superficie separada por líneas
// finas, en vez de una tarjeta por opción.
export function MenuGroup({ title, children }: MenuGroupProps) {
  const rows = Children.toArray(children);
  return (
    <View style={styles.group}>
      {title && (
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
      )}
      <View style={styles.surface}>
        {rows.map((row, index) => (
          <View key={index} style={index > 0 && styles.divided}>
            {row}
          </View>
        ))}
      </View>
    </View>
  );
}

type MenuRowProps = {
  title: string;
  description?: string;
  icon: ReactNode;
  // Estado breve a la derecha («En línea», «Activadas»); el color lo da el tono.
  value?: string;
  valueTone?: 'neutral' | 'positive' | 'attention';
  onPress: () => void;
};

const ICON_BOX_SIZE = 40;

const valueColors = {
  neutral: palette.neutral[600],
  positive: palette.signal[700],
  attention: palette.warning[600],
} as const;

export function MenuRow({
  title,
  description,
  icon,
  value,
  valueTone = 'neutral',
  onPress,
}: MenuRowProps) {
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={[title, description, value].filter(Boolean).join('. ')}
      onPress={onPress}
      // Fila a todo el ancho: se resalta el fondo en lugar de encogerse.
      scaleTo={1}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <View style={styles.iconBox}>{icon}</View>
      <View style={styles.copy}>
        <Text style={styles.rowTitle}>{title}</Text>
        {description && <Text style={styles.description}>{description}</Text>}
      </View>
      {value && <Text style={[styles.value, { color: valueColors[valueTone] }]}>{value}</Text>}
      <ChevronRightIcon color={palette.neutral[400]} size={20} strokeWidth={2} />
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  group: { gap: spacing[8] },
  title: { ...typography.overline12, color: palette.neutral[600], paddingHorizontal: spacing[4] },
  surface: {
    overflow: 'hidden',
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: palette.neutral[200],
    backgroundColor: palette.neutral[0],
  },
  divided: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: palette.neutral[200] },
  row: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    paddingVertical: spacing[12],
    paddingHorizontal: spacing[16],
  },
  rowPressed: { backgroundColor: palette.neutral[50] },
  iconBox: {
    width: ICON_BOX_SIZE,
    height: ICON_BOX_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    backgroundColor: palette.brand[50],
  },
  copy: { flex: 1, gap: spacing[2] },
  rowTitle: { ...typography.signalLabel15, color: palette.neutral[900] },
  description: { ...typography.signalBody13Comfortable, color: palette.neutral[600] },
  value: typography.signalLabel13,
});
