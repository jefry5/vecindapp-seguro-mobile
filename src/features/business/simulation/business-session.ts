import { useSyncExternalStore } from 'react';

// SIMULACIÓN: sustituye la sesión del backend hasta integrar el contrato de API.
export type SimulatedScenario = 'first-use' | 'monitoring';

type SimulatedSession = {
  businessName: string | null;
  scenario: SimulatedScenario;
};

const signedOut: SimulatedSession = { businessName: null, scenario: 'first-use' };

let session = signedOut;
const listeners = new Set<() => void>();

function update(next: SimulatedSession) {
  session = next;
  listeners.forEach((listener) => listener());
}

export function startSimulatedSession(
  businessName: string | null,
  scenario: SimulatedScenario = 'first-use',
) {
  update({ businessName, scenario });
}

export function endSimulatedSession() {
  update(signedOut);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useSimulatedBusinessName() {
  return useSyncExternalStore(subscribe, () => session.businessName);
}

export function useSimulatedScenario() {
  return useSyncExternalStore(subscribe, () => session.scenario);
}
