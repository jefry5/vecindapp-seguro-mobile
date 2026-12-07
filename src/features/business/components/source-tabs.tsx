import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { CountBadge } from '@/shared/components';
import { easing, motion, palette, radius, shadows, spacing, typography } from '@/shared/theme';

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
  const selectedIndex = sources.indexOf(selected);
  const tabWidth = useSharedValue(0);
  const position = useSharedValue(selectedIndex);

  // La pastilla blanca se desliza a la opción elegida (150 ms): se ve de dónde a dónde cambió.
  useEffect(() => {
    position.set(
      withTiming(selectedIndex, {
        duration: motion.fast - 30,
        easing: easing.out,
        reduceMotion: ReduceMotion.System,
      }),
    );
  }, [position, selectedIndex]);

  const pillStyle = useAnimatedStyle(() => ({
    width: tabWidth.get(),
    transform: [{ translateX: position.get() * (tabWidth.get() + TRACK_PADDING) }],
  }));

  return (
    <View
      accessibilityRole="tablist"
      style={styles.row}
      onLayout={(event) =>
        tabWidth.set(
          (event.nativeEvent.layout.width - TRACK_PADDING * (sources.length + 1)) / sources.length,
        )
      }
    >
      <Animated.View style={[styles.pill, pillStyle]} />
      {sources.map((source) => {
        const isSelected = source === selected;
        return (
          <Pressable
            key={source}
            accessibilityRole="tab"
            accessibilityLabel={`${sourceLabels[source]}, ${counts[source]} activas`}
            accessibilityState={{ selected: isSelected }}
            onPress={() => onSelect(source)}
            style={styles.tab}
          >
            <Text numberOfLines={1} style={[styles.label, isSelected && styles.labelSelected]}>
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
  // Elemento absoluto y sin hijos: animar su ancho no recalcula el resto de la fila.
  pill: {
    position: 'absolute',
    top: TRACK_PADDING,
    left: TRACK_PADDING,
    height: TAB_HEIGHT,
    borderRadius: radius.md,
    borderCurve: 'continuous',
    backgroundColor: palette.neutral[0],
    ...shadows.elevation01,
  },
  // Una sola línea: si el texto saltara de línea, la altura fija de la pestaña lo recortaría.
  label: { ...typography.label14, color: palette.neutral[600], flexShrink: 1 },
  labelSelected: { color: palette.neutral[900] },
});
