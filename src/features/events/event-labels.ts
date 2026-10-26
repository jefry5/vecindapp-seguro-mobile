import type { DismissalReason, ReviewStatus, Severity } from './api/events-api';

const typeLabels: Record<string, string> = {
  possible_robbery: 'Posible atraco',
  possible_multiple_robbery: 'Posible atraco múltiple',
};

// El tipo es una columna abierta en el backend: un valor nuevo no debe romper la pantalla.
export function eventTypeLabel(type: string) {
  return typeLabels[type] ?? 'Posible incidente';
}

export const severityLabels: Record<Severity, string> = {
  high: 'URGENTE · PRIORIDAD ALTA',
  medium: 'ATENCIÓN · PRIORIDAD MEDIA',
  low: 'PRIORIDAD BAJA',
};

export const priorityNames: Record<Severity, string> = {
  high: 'alta',
  medium: 'media',
  low: 'baja',
};

export const reviewStatusLabels: Record<ReviewStatus, string> = {
  pending: 'Pendiente de la autoridad',
  confirmed: 'Confirmada',
  dismissed: 'Descartada',
};

export const dismissalReasonLabels: Record<DismissalReason, string> = {
  incorrect_detection: 'Detección incorrecta',
  no_risk_observed: 'Sin riesgo observado',
  duplicate: 'Evento duplicado',
  other: 'Otro motivo',
};

const timeFormat = new Intl.DateTimeFormat('es-PE', {
  timeZone: 'America/Lima',
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
});

// Instantes en UTC del backend, presentados en hora de Lima.
export function formatEventTime(isoInstant: string) {
  return timeFormat.format(new Date(isoInstant));
}

export function clipSeconds(durationMs: number | null | undefined) {
  return durationMs ? Math.round(durationMs / 1000) : null;
}
