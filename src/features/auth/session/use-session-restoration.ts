import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { restoreSession, useSession } from './session-store';

void SplashScreen.preventAutoHideAsync();

// El navegador queda montado; el splash cubre la pantalla hasta saber si hay sesión.
export function useSessionRestoration() {
  const restoring = useSession().status === 'restoring';

  useEffect(() => {
    void restoreSession();
  }, []);

  useEffect(() => {
    if (!restoring) void SplashScreen.hideAsync();
  }, [restoring]);
}
