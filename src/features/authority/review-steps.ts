import type { RoadmapStep } from '@/shared/components';

export const REVIEW_STEPS_TITLE = 'Así es una revisión';

export const reviewSteps = [
  { title: 'Abre la incidencia', description: 'Consulta el evento asignado.' },
  { title: 'Revisa la evidencia', description: 'Observa el clip y su contexto.' },
  { title: 'Registra tu evaluación', description: 'Deja una decisión y observación.' },
] as const satisfies readonly RoadmapStep[];
