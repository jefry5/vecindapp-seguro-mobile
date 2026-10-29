import type { ReviewStatus, Severity } from '@/features/events';

export const reviewActionLabels: Record<Severity, string> = {
  high: 'Revisar ahora',
  medium: 'Revisar señales',
  low: 'Revisar señales',
};

export const priorityDetails: Record<Severity, string> = {
  high: 'Prioridad alta · Revisar ahora',
  medium: 'Prioridad media · señal probabilística',
  low: 'Prioridad baja · señal probabilística',
};

export const reviewLabels: Record<ReviewStatus, string> = {
  pending: 'Pendiente de revisión',
  confirmed: 'Confirmada',
  dismissed: 'Descartada',
};

export const REVIEW_DESCRIPTION = 'Revisa el contexto antes de tomar una decisión.';
