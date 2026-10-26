import type { LocationIssue } from './use-device-location';

export const locationIssueMessage: Record<LocationIssue, string> = {
  denied: 'Sin permiso de ubicación. Actívalo en los ajustes del celular para confirmar el punto.',
  unavailable: 'No pudimos obtener tu ubicación. Inténtalo de nuevo.',
};
