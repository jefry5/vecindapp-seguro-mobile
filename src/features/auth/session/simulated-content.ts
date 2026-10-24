// SIMULACIÓN: el contenido de negocio y autoridad sigue siendo de ejemplo hasta integrar sus
// módulos; aquí solo se elige qué escenario corresponde a la cuenta real.
// Rutas directas a simulation/ para no crear un ciclo con los índices de negocio y autoridad.
import {
  endSimulatedAuthoritySession,
  startSimulatedAuthoritySession,
} from '@/features/authority/simulation/authority-session';
import {
  endSimulatedSession,
  startSimulatedSession,
} from '@/features/business/simulation/business-session';
import { SIMULATED_BUSINESS_NAME } from '@/features/business/simulation/monitoring-data';

import type { Account } from '../api/account';

export function applySimulatedContent(
  account: Account,
  { isNewAccount }: { isNewAccount: boolean },
) {
  if (account.role === 'autoridad') {
    startSimulatedAuthoritySession(isNewAccount ? 'first-use' : 'assigned');
    return;
  }
  const hasBusiness = account.businessIds.length > 0;
  startSimulatedSession(
    hasBusiness ? SIMULATED_BUSINESS_NAME : null,
    hasBusiness ? 'monitoring' : 'first-use',
  );
}

// El alta del establecimiento (CTX-CREATE/CTX-LOCATION) se integra con el módulo de negocio.
export function applySimulatedBusinessSetup(businessName: string | null) {
  startSimulatedSession(businessName);
}

export function resetSimulatedContent() {
  endSimulatedSession();
  endSimulatedAuthoritySession();
}
