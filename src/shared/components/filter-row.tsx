import { StyleSheet, View } from 'react-native';

import { spacing } from '@/shared/theme';

import { FilterChip } from './filter-chip';

type FilterRowProps<T extends string> = {
  options: readonly { value: T; label: string }[];
  selected: T;
  onSelect: (value: T) => void;
};

export function FilterRow<T extends string>({ options, selected, onSelect }: FilterRowProps<T>) {
  return (
    <View style={styles.row}>
      {options.map(({ value, label }) => (
        <View key={value} style={styles.option}>
          <FilterChip label={label} selected={selected === value} onPress={() => onSelect(value)} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  // Cada chip mide lo que su texto y crece para llenar la fila; si no caben (texto grande del
  // sistema), pasan a la siguiente línea en vez de partir palabras.
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[8] },
  option: { flexGrow: 1 },
});
