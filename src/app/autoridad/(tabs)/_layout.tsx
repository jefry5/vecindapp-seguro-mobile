import { TabList, TabSlot, Tabs, TabTrigger } from 'expo-router/ui';

import { AuthorityTabButton } from '@/features/authority';
import { AppTabBar } from '@/shared/components';

export default function AuthorityTabsLayout() {
  return (
    <Tabs>
      <TabSlot />
      <TabList asChild>
        <AppTabBar>
          <TabTrigger name="inicio" href="/autoridad/inicio" asChild>
            <AuthorityTabButton tab="inicio" />
          </TabTrigger>
          <TabTrigger name="incidencias" href="/autoridad/incidencias" asChild>
            <AuthorityTabButton tab="incidencias" />
          </TabTrigger>
          <TabTrigger name="historial" href="/autoridad/historial" asChild>
            <AuthorityTabButton tab="historial" />
          </TabTrigger>
          <TabTrigger name="cuenta" href="/autoridad/cuenta" asChild>
            <AuthorityTabButton tab="cuenta" />
          </TabTrigger>
        </AppTabBar>
      </TabList>
    </Tabs>
  );
}
