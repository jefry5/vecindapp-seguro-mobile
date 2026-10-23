import { useRouter } from 'expo-router';
import type { TabTriggerSlotProps } from 'expo-router/ui';

import {
  AppTabButton,
  BellIcon,
  CameraIcon,
  HomeTabIcon,
  TAB_ICON_SIZE,
  TAB_ICON_STROKE,
} from '@/shared/components';

import { useSimulatedBusinessName } from '../simulation/business-session';
import { BusinessTabIcon } from './icons';

export type BusinessTab = 'inicio' | 'camaras' | 'alertas' | 'negocio';

const tabLabels = {
  inicio: 'Inicio',
  camaras: 'Cámaras',
  alertas: 'Alertas',
  negocio: 'Negocio',
} as const satisfies Record<BusinessTab, string>;

// En el prototipo, sin negocio registrado Cámaras y Negocio llevan al registro del negocio.
const tabsRequiringBusiness: readonly BusinessTab[] = ['camaras', 'negocio'];

type BusinessTabButtonProps = Omit<TabTriggerSlotProps, 'ref'> & {
  tab: BusinessTab;
};

export function BusinessTabButton({ tab, onPress, ...props }: BusinessTabButtonProps) {
  const router = useRouter();
  const businessName = useSimulatedBusinessName();
  const redirectsToRegistration = !businessName && tabsRequiringBusiness.includes(tab);

  return (
    <AppTabButton
      {...props}
      label={tabLabels[tab]}
      renderIcon={(color) => <TabIcon tab={tab} color={color} />}
      onPress={(event) => {
        if (!redirectsToRegistration) return onPress?.(event);
        // Evita que el enlace de la pestaña también cambie de pestaña.
        event.preventDefault();
        router.push('/registro/negocio/datos');
      }}
    />
  );
}

function TabIcon({ tab, color }: { tab: BusinessTab; color: string }) {
  const iconProps = { color, size: TAB_ICON_SIZE, strokeWidth: TAB_ICON_STROKE };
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
