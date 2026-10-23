import { useSyncExternalStore } from 'react';

// SIMULACIÓN: sustituye la sesión del backend hasta integrar el contrato de API.
// 'first-use' es el operador recién registrado, sin incidencias asignadas.
export type SimulatedAuthorityScenario = 'first-use' | 'assigned';

let scenario: SimulatedAuthorityScenario = 'first-use';
const listeners = new Set<() => void>();

export function startSimulatedAuthoritySession(next: SimulatedAuthorityScenario) {
  scenario = next;
  listeners.forEach((listener) => listener());
}

export function endSimulatedAuthoritySession() {
  startSimulatedAuthoritySession('first-use');
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useSimulatedAuthorityScenario() {
  return useSyncExternalStore(subscribe, () => scenario);
}
