// Contenido de cada perfil al entrar o salir. La autoridad consulta sus incidencias en cada
// pantalla; el negocio necesita su establecimiento cargado para todas las pestañas.
// Ruta directa para no crear un ciclo con el índice de negocio.
import {
  loadCurrentBusiness,
  resetCurrentBusiness,
} from '@/features/business/session/current-business';

import type { Account } from '../api/account';

export function loadProfileContent(account: Account) {
  if (account.role !== 'negocio') return;
  // Sin conexión se conserva lo último mostrado; las pantallas reintentan al abrirse.
  loadCurrentBusiness(account.businessIds[0] ?? null).catch(() => undefined);
}

export function resetProfileContent() {
  resetCurrentBusiness();
}
