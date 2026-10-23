import { useRouter } from 'expo-router';
import type { TabTriggerSlotProps } from 'expo-router/ui';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { palette, spacing, typography } from '@/shared/theme';

import { useSimulatedBusinessName } from '../simulation/business-session';
import { BellIcon, BusinessTabIcon, CameraIcon, HomeTabIcon } from './icons';

export type BusinessTab = 'inicio' | 'camaras' | 'alertas' | 'negocio';

const BAR_HEIGHT = 72;
const ICON_SIZE = 22;
const ICON_STROKE = 1.65;

const tabLabels = {
  inicio: 'Inicio',
  camaras: 'Cámaras',
  alertas: 'Alertas',
  negocio: 'Negocio',
} as const satisfies Record<BusinessTab, string>;

// En el prototipo, sin negocio registrado Cámaras y Negocio llevan al registro del negocio.
const tabsRequiringBusiness: readonly BusinessTab[] = ['camaras', 'negocio'];

export function BusinessTabBar({
  children,
  style,
  ...viewProps
}: ViewProps & { children: ReactNode }) {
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

type BusinessTabButtonProps = Omit<TabTriggerSlotProps, 'ref'> & {
  tab: BusinessTab;
};

export function BusinessTabButton({ tab, isFocused, onPress, ...props }: BusinessTabButtonProps) {
  const router = useRouter();
  const businessName = useSimulatedBusinessName();
  const color = isFocused ? palette.brand[600] : palette.neutral[500];
  const redirectsToRegistration = !businessName && tabsRequiringBusiness.includes(tab);

  return (
    <Pressable
      {...props}
      accessibilityRole="tab"
      accessibilityLabel={tabLabels[tab]}
      accessibilityState={{ selected: !!isFocused }}
      onPress={(event) => {
        if (!redirectsToRegistration) return onPress?.(event);
        // Evita que el enlace de la pestaña también cambie de pestaña.
        event.preventDefault();
        router.push('/registro/negocio/datos');
      }}
      style={styles.tab}
    >
      <TabIcon tab={tab} color={color} />
      <Text style={[isFocused ? styles.labelActive : styles.label, { color }]}>
        {tabLabels[tab]}
      </Text>
    </Pressable>
  );
}

function TabIcon({ tab, color }: { tab: BusinessTab; color: string }) {
  const iconProps = { color, size: ICON_SIZE, strokeWidth: ICON_STROKE };
  switch (tab) {
    case 'inicio':
      return <HomeTabIcon {...iconProps} />;
    case 'camaras':
      return <CameraIcon {...iconProps} accentColor={color} />;
    case 'alertas':
      return <BellIcon {...iconProps} />;
    case 'negocio':
      return <BusinessTabIcon {...iconProps} />;
  }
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
