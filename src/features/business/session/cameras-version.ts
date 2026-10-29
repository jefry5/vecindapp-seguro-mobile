import { useSyncExternalStore } from 'react';

let version = 0;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// La lista de cámaras se consulta una vez; tras registrar o pausar una cámara se vuelve a pedir.
export function refreshCameras() {
  version += 1;
  listeners.forEach((listener) => listener());
}

export function useCamerasVersion() {
  return useSyncExternalStore(subscribe, () => version);
}
