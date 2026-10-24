import { useSyncExternalStore } from 'react';

import { fetchBusiness, fetchBusinessSummary, type Business } from '../api/business-api';
import { endSimulatedSession, startSimulatedSession } from '../simulation/business-session';

let business: Business | null = null;
let configured = false;
const listeners = new Set<() => void>();

function setBusiness(next: Business | null) {
  business = next;
  listeners.forEach((listener) => listener());
}

// Nombre y estado de configuración son reales; las listas (cámaras, alertas) siguen simuladas
// hasta integrar sus módulos y usan este escenario.
function syncSimulatedContent(next: Business | null) {
  startSimulatedSession(next?.name ?? null, configured ? 'monitoring' : 'first-use');
}

export async function loadCurrentBusiness(businessId: string | null) {
  if (!businessId) {
    configured = false;
    setBusiness(null);
    syncSimulatedContent(null);
    return;
  }
  const [loaded, summary] = await Promise.all([
    fetchBusiness(businessId),
    fetchBusinessSummary(businessId),
  ]);
  configured = summary.configurationStatus === 'configured';
  setBusiness(loaded);
  syncSimulatedContent(loaded);
}

export function replaceCurrentBusiness(next: Business) {
  setBusiness(next);
  syncSimulatedContent(next);
}

export function resetCurrentBusiness() {
  configured = false;
  setBusiness(null);
  endSimulatedSession();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useCurrentBusiness() {
  return useSyncExternalStore(subscribe, () => business);
}
