import type { Href } from 'expo-router';

import type { Role } from '../api/account';

const homeByRole = {
  negocio: '/inicio',
  autoridad: '/autoridad/inicio',
} as const satisfies Record<Role, Href>;

export function homeHrefFor(role: Role) {
  return homeByRole[role];
}
