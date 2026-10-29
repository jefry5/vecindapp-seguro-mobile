import type { TabTriggerSlotProps } from 'expo-router/ui';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { palette, spacing, typography } from '@/shared/theme';

const BAR_HEIGHT = 72;

export const TAB_ICON_SIZE = 22;
export const TAB_ICON_STROKE = 1.65;

export function AppTabBar({ children, style, ...viewProps }: ViewProps & { children: ReactNode }) {
  const { bottom } = useSafeAreaInsets();
  return (
    <View
      {...viewProps}
      accessibilityRole="tablist"
      style={[style, styles.bar, { paddingBottom: bottom }]}
    >
      {children}
    </View>
  );
}

type AppTabButtonProps = Omit<TabTriggerSlotProps, 'ref'> & {
  label: string;
  renderIcon: (color: string) => ReactNode;
};

export function AppTabButton({ label, renderIcon, isFocused, ...props }: AppTabButtonProps) {
  const color = isFocused ? palette.brand[600] : palette.neutral[500];
  return (
    <Pressable
      {...props}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: !!isFocused }}
      style={styles.tab}
    >
      {renderIcon(color)}
      <Text style={[isFocused ? styles.labelActive : styles.label, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: palette.neutral[200],
    backgroundColor: palette.neutral[0],
  },
  tab: {
    flex: 1,
    height: BAR_HEIGHT - 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[4],
  },
  labelActive: typography.signalLabel11,
  label: typography.signalBody11,
});
