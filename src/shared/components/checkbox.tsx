import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, Text, View, type PressableProps } from 'react-native';
import Animated from 'react-native-reanimated';

import { palette, sizes, spacing, typography } from '@/shared/theme';

import { markEntering } from './entering';
import { CheckIcon } from './icons';

type CheckboxProps = Omit<PressableProps, 'children' | 'style' | 'onPress'> & {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

const ROW_HEIGHT = 44;
const BOX_SIZE = 20;
const BOX_RADIUS = 4;
const CHECK_SIZE = 16;

export function Checkbox({ label, checked, onChange, disabled, ...pressableProps }: CheckboxProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked, disabled: !!disabled }}
      disabled={disabled}
      hitSlop={(sizes.minTouchTarget - ROW_HEIGHT) / 2}
      onPress={() => {
        // Respuesta táctil sutil al cambiar (iOS; en Android suele no sentirse).
        if (process.env.EXPO_OS === 'ios') void Haptics.selectionAsync();
        onChange(!checked);
      }}
      style={styles.row}
      {...pressableProps}
    >
      <View style={[styles.box, checked ? styles.boxChecked : styles.boxUnchecked]}>
        {checked && (
          <Animated.View entering={markEntering}>
            <CheckIcon color={palette.neutral[0]} size={CHECK_SIZE} strokeWidth={2} />
          </Animated.View>
        )}
      </View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: ROW_HEIGHT, flexDirection: 'row', alignItems: 'center', gap: spacing[12] },
  box: {
    width: BOX_SIZE,
    height: BOX_SIZE,
    borderRadius: BOX_RADIUS,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxChecked: { backgroundColor: palette.brand[600] },
  boxUnchecked: {
    backgroundColor: palette.neutral[0],
    borderWidth: 1.5,
    borderColor: palette.neutral[400],
  },
  label: { ...typography.body14, color: palette.neutral[700], flexShrink: 1 },
});
