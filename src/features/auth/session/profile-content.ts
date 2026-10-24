// Contenido de cada perfil al entrar o salir. El negocio se carga del backend; el contenido de la
// autoridad sigue siendo SIMULACIÓN hasta integrar su módulo.
// Rutas directas para no crear un ciclo con los índices de negocio y autoridad.
import {
  endSimulatedAuthoritySession,
  startSimulatedAuthoritySession,
} from '@/features/authority/simulation/authority-session';
import {
  loadCurrentBusiness,
  resetCurrentBusiness,
} from '@/features/business/session/current-business';

import type { Account } from '../api/account';

export function loadProfileContent(account: Account, { isNewAccount }: { isNewAccount: boolean }) {
  if (account.role === 'autoridad') {
    startSimulatedAuthoritySession(isNewAccount ? 'first-use' : 'assigned');
    return;
  }
  // Sin conexión se conserva lo último mostrado; las pantallas reintentan al abrirse.
  loadCurrentBusiness(account.businessIds[0] ?? null).catch(() => undefined);
}

export function resetProfileContent() {
  resetCurrentBusiness();
  endSimulatedAuthoritySession();
}
