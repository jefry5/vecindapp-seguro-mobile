import type { TabTriggerSlotProps } from 'expo-router/ui';

import { AppTabButton, HomeTabIcon, TAB_ICON_SIZE, TAB_ICON_STROKE } from '@/shared/components';

import { AccountTabIcon, HistoryTabIcon, IncidentsTabIcon } from './icons';

export type AuthorityTab = 'inicio' | 'incidencias' | 'historial' | 'cuenta';

const tabLabels = {
  inicio: 'Inicio',
  incidencias: 'Incidencias',
  historial: 'Historial',
  cuenta: 'Cuenta',
} as const satisfies Record<AuthorityTab, string>;

const tabIcons = {
  inicio: HomeTabIcon,
  incidencias: IncidentsTabIcon,
  historial: HistoryTabIcon,
  cuenta: AccountTabIcon,
} as const satisfies Record<AuthorityTab, unknown>;

type AuthorityTabButtonProps = Omit<TabTriggerSlotProps, 'ref'> & {
  tab: AuthorityTab;
};

export function AuthorityTabButton({ tab, ...props }: AuthorityTabButtonProps) {
  const Icon = tabIcons[tab];
  return (
    <AppTabButton
      {...props}
      label={tabLabels[tab]}
      renderIcon={(color) => (
        <Icon color={color} size={TAB_ICON_SIZE} strokeWidth={TAB_ICON_STROKE} />
      )}
    />
  );
}
