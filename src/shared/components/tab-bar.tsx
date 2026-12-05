import type { TabTriggerSlotProps } from 'expo-router/ui';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { palette, spacing, typography } from '@/shared/theme';

const BAR_HEIGHT = 72;
const INDICATOR_WIDTH = 56;
const INDICATOR_HEIGHT = 30;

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
  const color = isFocused ? palette.brand[700] : palette.neutral[500];
  return (
    <Pressable
      {...props}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: !!isFocused }}
      style={styles.tab}
    >
      <View collapsable={false} style={[styles.indicator, isFocused && styles.indicatorActive]}>
        {renderIcon(color)}
      </View>
      <Text style={[isFocused ? styles.labelActive : styles.label, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.neutral[200],
    backgroundColor: palette.neutral[0],
    boxShadow: '0px -2px 12px 0px rgba(16, 24, 40, 0.05)',
  },
  // Indicador de pestaña activa (Material 3): fijo, sin animar; se cambia de pestaña a cada rato.
  indicator: {
    width: INDICATOR_WIDTH,
    height: INDICATOR_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    // Radio exacto (no `pill`): Android no repinta un radio 999 al activarse la pestaña.
    borderRadius: INDICATOR_HEIGHT / 2,
  },
  indicatorActive: { backgroundColor: palette.brand[50] },
  tab: {
    flex: 1,
    height: BAR_HEIGHT - 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[4],
  },
  labelActive: typography.signalLabel12,
  label: typography.signalBody12Comfortable,
});
