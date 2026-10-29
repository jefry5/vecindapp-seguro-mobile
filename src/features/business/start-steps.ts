import type { RoadmapStep } from '@/shared/components';

import type { BusinessSummary } from './api/business-api';

export const BUSINESS_START_TITLE = 'Tu ruta de inicio';

export const businessStartSteps = [
  { title: 'Registra tu negocio', description: 'Datos y ubicación en un solo paso.' },
  { title: 'Añade una cámara', description: 'Elige la cámara de tu negocio.' },
  { title: 'Activa el monitoreo', description: 'Tu cámara conectada empieza a vigilar.' },
] as const satisfies readonly RoadmapStep[];

// Paso actual según el estado real: 4 significa que la ruta está completa.
export function businessStartStep(hasBusiness: boolean, summary: BusinessSummary | null) {
  if (!hasBusiness) return 1;
  if (!summary || summary.cameraCount === 0) return 2;
  return summary.monitoredCameraCount > 0 ? 4 : 3;
}
