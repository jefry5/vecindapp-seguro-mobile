// SIMULACIÓN: incidencias de ejemplo con los textos de Figma hasta integrar el contrato de API.
export type IncidentPriority = 'high' | 'medium';
export type IncidentReview = 'pending' | 'confirmed' | 'dismissed' | 'expired';

export type SimulatedIncident = {
  id: string;
  title: string;
  priority: IncidentPriority;
  place: string;
  time: string;
  clipSeconds: number;
  signals: string;
  review: IncidentReview;
  observation?: string;
};

const signals = 'Actividad inusual en la zona de entrada.';

const simulatedIncidents: readonly SimulatedIncident[] = [
  {
    id: 'posible-atraco',
    title: 'Posible atraco',
    priority: 'high',
    place: 'Entrada principal',
    time: 'hoy, 14:32',
    clipSeconds: 10,
    signals,
    review: 'pending',
  },
  {
    id: 'posible-violencia',
    title: 'Posible violencia física',
    priority: 'medium',
    place: 'Almacén',
    time: 'hoy, 13:15',
    clipSeconds: 8,
    signals,
    review: 'pending',
  },
  {
    id: 'incidencia-confirmada',
    title: 'Incidencia confirmada',
    priority: 'high',
    place: 'Entrada principal',
    time: 'ayer, 19:42',
    clipSeconds: 12,
    signals,
    review: 'confirmed',
    observation: 'Se observó una situación que requiere seguimiento.',
  },
  {
    id: 'actividad-sin-riesgo',
    title: 'Actividad sin riesgo',
    priority: 'medium',
    place: 'Caja',
    time: 'ayer, 18:05',
    clipSeconds: 12,
    signals,
    review: 'dismissed',
    observation: 'No se observó una situación de riesgo en el clip.',
  },
  {
    id: 'evento-revisado',
    title: 'Evento revisado',
    priority: 'medium',
    place: 'Almacén',
    time: 'ayer, 18:05',
    clipSeconds: 12,
    signals,
    review: 'dismissed',
  },
  {
    id: 'atraco-vencido',
    title: 'Posible atraco',
    priority: 'high',
    place: 'Almacén',
    time: 'lun, 09:30',
    clipSeconds: 12,
    signals,
    review: 'expired',
    observation: 'Este evento venció sin una evaluación registrada.',
  },
];

export const pendingSimulatedIncidents = simulatedIncidents.filter(
  (incident) => incident.review === 'pending',
);

export const reviewedSimulatedIncidents = simulatedIncidents.filter(
  (incident) => incident.review !== 'pending',
);

// Figma muestra en «Todas» la revisión más reciente junto a las pendientes.
export const latestReviewedSimulatedIncident = simulatedIncidents.find(
  (incident) => incident.id === 'evento-revisado',
);

export const findSimulatedIncident = (id: string | undefined) =>
  simulatedIncidents.find((incident) => incident.id === id);
