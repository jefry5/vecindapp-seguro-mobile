import type { RecordCardTone } from '@/shared/components';

import type { Camera, DeviceStatus, EquipmentType, MonitoringStatus } from './api/camera-api';

export const equipmentLabels: Record<EquipmentType, string> = { ip: 'IP', dvr: 'DVR', nvr: 'NVR' };

export const monitoringBadges: Record<MonitoringStatus, { badge: string; tone: RecordCardTone }> = {
  monitored: { badge: 'Monitoreada', tone: 'positive' },
  pending: { badge: 'Pendiente de vinculación', tone: 'pending' },
  offline: { badge: 'Sin conexión', tone: 'unavailable' },
  unknown: { badge: 'Estado desconocido', tone: 'neutral' },
};

// Una cámara pausada no envía video: eso prima sobre su último estado de monitoreo.
export function cameraBadge(camera: Pick<Camera, 'monitoringStatus' | 'transmissionStatus'>) {
  return camera.transmissionStatus === 'paused'
    ? { badge: 'Transmisión pausada', tone: 'neutral' as const }
    : monitoringBadges[camera.monitoringStatus];
}

export const deviceStatusLabels: Record<DeviceStatus, string> = {
  online: 'En línea',
  offline: 'Sin conexión',
  unknown: 'Estado desconocido',
};
