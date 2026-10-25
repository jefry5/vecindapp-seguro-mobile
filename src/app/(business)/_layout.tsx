import { TabList, TabSlot, Tabs, TabTrigger } from 'expo-router/ui';

import { RoleGate } from '@/features/auth';
import { EventSync } from '@/features/events';
import { NotificationsGate } from '@/features/notifications';
import { BusinessTabButton } from '@/features/business';
import { AppTabBar } from '@/shared/components';

export default function BusinessLayout() {
  return (
    <RoleGate role="negocio">
      <EventSync />
      <NotificationsGate />
      <Tabs>
        <TabSlot />
        <TabList asChild>
          <AppTabBar>
            <TabTrigger name="inicio" href="/inicio" asChild>
              <BusinessTabButton tab="inicio" />
            </TabTrigger>
            <TabTrigger name="camaras" href="/camaras" asChild>
              <BusinessTabButton tab="camaras" />
            </TabTrigger>
            <TabTrigger name="alertas" href="/alertas" asChild>
              <BusinessTabButton tab="alertas" />
            </TabTrigger>
            <TabTrigger name="negocio" href="/negocio" asChild>
              <BusinessTabButton tab="negocio" />
            </TabTrigger>
          </AppTabBar>
        </TabList>
      </Tabs>
    </RoleGate>
  );
}
