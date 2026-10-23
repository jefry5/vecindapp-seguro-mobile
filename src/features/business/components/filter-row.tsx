import { StyleSheet, View } from 'react-native';

import { FilterChip } from '@/shared/components';
import { spacing } from '@/shared/theme';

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
  row: { flexDirection: 'row', gap: spacing[8] },
  option: { flex: 1 },
});
