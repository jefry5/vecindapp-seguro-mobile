import type { IncidentPriority, IncidentReview } from './simulation/review-data';

export const severityLabels = {
  high: 'URGENTE · PRIORIDAD ALTA',
  medium: 'ATENCIÓN · PRIORIDAD MEDIA',
} as const satisfies Record<IncidentPriority, string>;

export const reviewActionLabels = {
  high: 'Revisar ahora',
  medium: 'Revisar señales',
} as const satisfies Record<IncidentPriority, string>;

export const priorityDetails = {
  high: 'Prioridad alta · Revisar ahora',
  medium: 'Prioridad media · señal probabilística',
} as const satisfies Record<IncidentPriority, string>;

export const reviewLabels = {
  pending: 'Pendiente de revisión',
  confirmed: 'Confirmada',
  dismissed: 'Descartada',
  expired: 'Vencida',
} as const satisfies Record<IncidentReview, string>;

export const REVIEW_DESCRIPTION = 'Revisa el contexto antes de tomar una decisión.';

export const SIMULATED_SITE_NAME = 'Tienda Centro';

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
