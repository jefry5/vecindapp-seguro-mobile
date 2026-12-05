import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CountBadge } from '@/shared/components';
import { palette, radius, shadows, spacing, typography } from '@/shared/theme';

export type AlertSource = 'negocio' | 'cerca';

type SourceTabsProps = {
  selected: AlertSource;
  counts: Record<AlertSource, number>;
  onSelect: (source: AlertSource) => void;
};

const TAB_HEIGHT = 44;
const TRACK_PADDING = 4;

const sourceLabels = {
  negocio: 'Mi negocio',
  cerca: 'Cerca de mí',
} as const satisfies Record<AlertSource, string>;

const sources: readonly AlertSource[] = ['negocio', 'cerca'];

export function SourceTabs({ selected, counts, onSelect }: SourceTabsProps) {
  return (
    <View accessibilityRole="tablist" style={styles.row}>
      {sources.map((source) => {
        const isSelected = source === selected;
        return (
          <Pressable
            key={source}
            accessibilityRole="tab"
            accessibilityLabel={`${sourceLabels[source]}, ${counts[source]} activas`}
            accessibilityState={{ selected: isSelected }}
            onPress={() => onSelect(source)}
            style={[styles.tab, isSelected && styles.tabSelected]}
          >
            <Text style={[styles.label, isSelected && styles.labelSelected]}>
              {sourceLabels[source]}
            </Text>
            <CountBadge count={counts[source]} tone={isSelected ? 'active' : 'neutral'} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  // Control segmentado: la opción elegida se levanta sobre una pista gris.
  row: {
    flexDirection: 'row',
    gap: TRACK_PADDING,
    padding: TRACK_PADDING,
    borderRadius: radius.xl,
    borderCurve: 'continuous',
    backgroundColor: palette.neutral[100],
  },
  tab: {
    flex: 1,
    height: TAB_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[6],
    borderRadius: radius.md,
    borderCurve: 'continuous',
  },
  tabSelected: { backgroundColor: palette.neutral[0], ...shadows.elevation01 },
  label: { ...typography.label14, color: palette.neutral[600] },
  labelSelected: { color: palette.neutral[900] },
});
