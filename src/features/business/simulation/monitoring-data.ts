// SIMULACIÓN: cámaras, alertas y avisos de ejemplo de Figma hasta integrar el contrato de API.
export const SIMULATED_BUSINESS_NAME = 'Tienda Centro';
// La cámara del formulario de registro se muestra como «Entrada principal».
export const SIMULATED_REGISTERED_CAMERA_ID = 'entrada-principal';

export type CameraStatus = 'monitored' | 'pending';
export type AlertPriority = 'high' | 'medium';
export type AlertReview = 'pending' | 'confirmed' | 'dismissed' | 'expired';
export type NearbyVerification = 'pending' | 'dismissed';

export type SimulatedCamera = {
  id: string;
  name: string;
  summary: string;
  zone: string;
  type: string;
  channel: string;
  lastActivity: string;
};

export type SimulatedAlert = {
  id: string;
  title: string;
  cameraId: string;
  place: string;
  time: string;
  clipSeconds: number;
  priority: AlertPriority;
  review: AlertReview;
  signals: string;
  observation?: string;
};

export type SimulatedNearbyNotice = {
  id: string;
  title: string;
  distanceMeters: number;
  time: string;
  verification: NearbyVerification;
};

export const simulatedCameras: readonly SimulatedCamera[] = [
  {
    id: 'entrada-principal',
    name: 'Entrada principal',
    summary: 'Cámara IP · zona de entrada',
    zone: 'Entrada',
    type: 'Cámara IP',
    channel: '1',
    lastActivity: 'hoy, 14:32',
  },
  {
    id: 'caja',
    name: 'Caja',
    summary: 'DVR · canal 02',
    zone: 'Caja',
    type: 'DVR',
    channel: '2',
    lastActivity: 'hoy, 13:15',
  },
  {
    id: 'almacen',
    name: 'Almacén',
    summary: 'Cámara IP · zona interior',
    zone: 'Almacén',
    type: 'Cámara IP',
    channel: '3',
    lastActivity: 'hoy, 13:15',
  },
];

export const simulatedAlerts: readonly SimulatedAlert[] = [
  {
    id: 'atraco-entrada',
    title: 'Posible atraco',
    cameraId: 'entrada-principal',
    place: 'Entrada principal',
    time: 'hoy, 14:32',
    clipSeconds: 10,
    priority: 'high',
    review: 'pending',
    signals:
      'Actividad inusual en la entrada. La detección puede equivocarse; la autoridad revisará la evidencia.',
  },
  {
    id: 'violencia-almacen',
    title: 'Posible violencia física',
    cameraId: 'almacen',
    place: 'Almacén',
    time: 'hoy, 13:15',
    clipSeconds: 8,
    priority: 'medium',
    review: 'pending',
    signals: 'Señales de posible violencia física en Almacén. La autoridad revisará la evidencia.',
  },
  {
    id: 'confirmada-entrada',
    title: 'Incidencia confirmada',
    cameraId: 'entrada-principal',
    place: 'Entrada principal',
    time: 'ayer, 19:42',
    clipSeconds: 12,
    priority: 'high',
    review: 'confirmed',
    signals:
      'Clip asociado a la alerta seleccionada. La autoridad es responsable de verificar la incidencia.',
    observation: 'Se observó una situación que requiere seguimiento.',
  },
  {
    id: 'descartada-caja',
    title: 'Actividad sin riesgo',
    cameraId: 'caja',
    place: 'Caja',
    time: 'ayer, 18:05',
    clipSeconds: 10,
    priority: 'medium',
    review: 'dismissed',
    signals:
      'Clip asociado a la alerta seleccionada. La autoridad es responsable de verificar la incidencia.',
    observation: 'No se observó una situación de riesgo en el clip.',
  },
  {
    id: 'vencida-almacen',
    title: 'Posible atraco',
    cameraId: 'almacen',
    place: 'Almacén',
    time: 'lun, 09:30',
    clipSeconds: 10,
    priority: 'high',
    review: 'expired',
    signals:
      'Clip asociado a la alerta seleccionada. La autoridad es responsable de verificar la incidencia.',
    observation: 'Este evento venció sin una evaluación registrada.',
  },
];

export const simulatedNearbyNotices: readonly SimulatedNearbyNotice[] = [
  {
    id: 'atraco-cercano',
    title: 'Posible atraco',
    distanceMeters: 180,
    time: 'hoy, 14:32',
    verification: 'pending',
  },
  {
    id: 'descartado-cercano',
    title: 'Aviso cercano descartado',
    distanceMeters: 180,
    time: 'hoy, 14:32',
    verification: 'dismissed',
  },
];

export const findSimulatedCamera = (id: string) =>
  simulatedCameras.find((camera) => camera.id === id);

export const findSimulatedAlert = (id: string) => simulatedAlerts.find((alert) => alert.id === id);

export const findSimulatedNearbyNotice = (id: string) =>
  simulatedNearbyNotices.find((notice) => notice.id === id);

export const pendingSimulatedAlerts = simulatedAlerts.filter((alert) => alert.review === 'pending');

export const reviewedSimulatedAlerts = simulatedAlerts.filter(
  (alert) => alert.review !== 'pending',
);

export const activeSimulatedNearbyNotices = simulatedNearbyNotices.filter(
  (notice) => notice.verification === 'pending',
);

export const closedSimulatedNearbyNotices = simulatedNearbyNotices.filter(
  (notice) => notice.verification !== 'pending',
);

export const activeAlertCounts = {
  negocio: pendingSimulatedAlerts.length,
  cerca: activeSimulatedNearbyNotices.length,
};
