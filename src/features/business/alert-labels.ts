import type { AlertPriority, AlertReview } from './simulation/monitoring-data';

export const severityLabels = {
  high: 'URGENTE · PRIORIDAD ALTA',
  medium: 'ATENCIÓN · PRIORIDAD MEDIA',
} as const satisfies Record<AlertPriority, string>;

export const priorityNames = {
  high: 'alta',
  medium: 'media',
} as const satisfies Record<AlertPriority, string>;

export const reviewLabels = {
  pending: 'Pendiente de la autoridad',
  confirmed: 'Confirmada',
  dismissed: 'Descartada',
  expired: 'Vencida',
} as const satisfies Record<AlertReview, string>;

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
