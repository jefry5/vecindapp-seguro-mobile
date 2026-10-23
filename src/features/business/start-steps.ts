import type { RoadmapStep } from '@/shared/components';

export const BUSINESS_START_TITLE = 'Tu ruta de inicio';

export const businessStartSteps = [
  { title: 'Registra tu negocio', description: 'Datos y ubicación en un solo paso.' },
  { title: 'Añade una cámara', description: 'Elige la cámara de tu negocio.' },
  { title: 'Vincula el equipo local', description: 'Activa el análisis en tu negocio.' },
] as const satisfies readonly RoadmapStep[];
