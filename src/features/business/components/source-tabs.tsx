import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CountBadge } from '@/shared/components';
import { palette, spacing, typography } from '@/shared/theme';

export type AlertSource = 'negocio' | 'cerca';

type SourceTabsProps = {
  selected: AlertSource;
  counts: Record<AlertSource, number>;
  onSelect: (source: AlertSource) => void;
};

const TAB_HEIGHT = 44;
const INDICATOR_HEIGHT = 2;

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
  row: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: palette.neutral[200] },
  tab: {
    flex: 1,
    height: TAB_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[6],
  },
  tabSelected: { borderBottomWidth: INDICATOR_HEIGHT, borderBottomColor: palette.brand[600] },
  label: { ...typography.label14, color: palette.neutral[500] },
  labelSelected: { color: palette.brand[600] },
});
