import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

import { ArrowLeftIcon } from './icons';

type SectionHeaderProps = {
  title: string;
  context?: string;
  description?: string;
  onBack?: () => void;
  backLabel?: string;
  // Acción junto al título, p. ej. el contador de revisores de Evidencia.
  accessory?: ReactNode;
};

const BACK_SIZE = 44;
const BACK_ICON_SIZE = 24;
const BACK_ICON_STROKE = 1.8;

export function SectionHeader({
  title,
  context,
  description,
  onBack,
  backLabel = 'Volver',
  accessory,
}: SectionHeaderProps) {
  return (
    <View style={styles.header}>
      {(onBack || context) && (
        <View style={[styles.topRow, onBack && styles.topRowWithBack]}>
          {onBack && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={backLabel}
              onPress={onBack}
              style={styles.back}
            >
              <View style={styles.backIcon}>
                <ArrowLeftIcon
                  color={palette.brand[600]}
                  size={BACK_ICON_SIZE}
                  strokeWidth={BACK_ICON_STROKE}
                />
              </View>
            </Pressable>
          )}
          {context && <Text style={styles.context}>{context}</Text>}
        </View>
      )}
      <View style={styles.titleRow}>
        <Text accessibilityRole="header" style={[styles.title, styles.titleText]}>
          {title}
        </Text>
        {accessory}
      </View>
      {description && <Text style={styles.description}>{description}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing[8] },
  titleRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing[8] },
  titleText: { flex: 1 },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
  topRowWithBack: { minHeight: BACK_SIZE },
  back: {
    width: BACK_SIZE,
    height: BACK_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius[12],
    backgroundColor: palette.neutral[0],
  },
  backIcon: { borderRadius: radius[12], backgroundColor: palette.brand[50] },
  context: { ...typography.caption12, color: palette.signal[700], flexShrink: 1 },
  title: { ...typography.heading24, color: palette.neutral[900] },
  description: { ...typography.body14, color: palette.neutral[500] },
});
