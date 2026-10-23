import { useSyncExternalStore } from 'react';

// SIMULACIÓN: sustituye la sesión del backend hasta integrar el contrato de API.
let businessName: string | null = null;
const listeners = new Set<() => void>();

export function setSimulatedBusinessName(name: string | null) {
  businessName = name;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useSimulatedBusinessName() {
  return useSyncExternalStore(subscribe, () => businessName);
}
