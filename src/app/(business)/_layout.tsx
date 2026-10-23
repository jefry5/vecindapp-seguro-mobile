import { TabList, TabSlot, Tabs, TabTrigger } from 'expo-router/ui';

import { BusinessTabBar, BusinessTabButton } from '@/features/business';

export default function BusinessLayout() {
  return (
    <Tabs>
      <TabSlot />
      <TabList asChild>
        <BusinessTabBar>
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
        </BusinessTabBar>
      </TabList>
    </Tabs>
  );
}
