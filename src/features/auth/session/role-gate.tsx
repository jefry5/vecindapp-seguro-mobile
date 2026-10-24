import { Redirect } from 'expo-router';
import type { ReactNode } from 'react';

import type { Role } from '../api/account';
import { homeHrefFor } from './home-href';
import { useSession } from './session-store';

type RoleGateProps = { role: Role; children: ReactNode };

// Refleja en la navegación el rol que devolvió el servidor; los permisos los aplica el backend.
export function RoleGate({ role, children }: RoleGateProps) {
  const session = useSession();

  if (session.status === 'restoring') return null;
  if (session.status === 'signed-out') return <Redirect href="/iniciar-sesion" withAnchor />;
  if (session.account.role !== role) return <Redirect href={homeHrefFor(session.account.role)} />;
  return children;
}
