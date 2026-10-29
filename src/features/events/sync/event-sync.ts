import { useEffect, useSyncExternalStore } from 'react';
import { AppState } from 'react-native';

import { apiRequest, useApiQuery } from '@/shared/api';

const POLL_INTERVAL_MS = 15_000;

let cursor: string | null = null;
let version = 0;
const listeners = new Set<() => void>();

// También tras un cambio propio, para que las pantallas abiertas no esperen al siguiente sondeo.
export function refreshEvents() {
  version += 1;
  listeners.forEach((listener) => listener());
}

// SYNC-CHANGES: solo trae identificadores; las pantallas vuelven a consultar lo que muestran.
async function pollChanges() {
  try {
    const query = cursor ? `?cursor=${encodeURIComponent(cursor)}` : '';
    const result = await apiRequest<{
      changes: unknown[];
      next_cursor: string;
      resync_required: boolean;
    }>(`/sync/changes${query}`);
    const firstPoll = cursor === null;
    cursor = result.next_cursor;
    if (!firstPoll && (result.changes.length > 0 || result.resync_required)) refreshEvents();
  } catch {
    // Sin red se reintenta en el siguiente ciclo; las pantallas conservan lo que muestran.
  }
}

// Se monta una vez por perfil: mientras la app está en primer plano consulta cambios del ámbito.
export function useEventSync() {
  useEffect(() => {
    cursor = null;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = () => {
      void pollChanges();
      timer = setInterval(() => void pollChanges(), POLL_INTERVAL_MS);
    };
    const stop = () => clearInterval(timer);
    start();
    const subscription = AppState.addEventListener('change', (state) => {
      stop();
      if (state === 'active') start();
    });
    return () => {
      stop();
      subscription.remove();
    };
  }, []);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Cambia cuando el backend informa de eventos nuevos o actualizados.
export function useEventsSyncVersion() {
  return useSyncExternalStore(subscribe, () => version);
}

// Consulta de eventos o avisos que se repite sola cuando el backend informa de cambios.
export function useEventQuery<T>(fetcher: () => Promise<T>, key: string | null) {
  const syncVersion = useEventsSyncVersion();
  return useApiQuery(fetcher, key === null ? null : `${key}@${syncVersion}`);
}

// Monta el sondeo de cambios dentro del navegador de cada perfil.
export function EventSync() {
  useEventSync();
  return null;
}
