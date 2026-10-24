import type { RecordCardTone } from '@/shared/components';

import type { DeviceStatus, EquipmentType, MonitoringStatus } from './api/camera-api';

export const equipmentLabels: Record<EquipmentType, string> = { ip: 'IP', dvr: 'DVR', nvr: 'NVR' };

export const monitoringBadges: Record<MonitoringStatus, { badge: string; tone: RecordCardTone }> = {
  monitored: { badge: 'Monitoreada', tone: 'positive' },
  pending: { badge: 'Pendiente de vinculación', tone: 'pending' },
  offline: { badge: 'Sin conexión', tone: 'unavailable' },
  unknown: { badge: 'Estado desconocido', tone: 'neutral' },
};

export const deviceStatusLabels: Record<DeviceStatus, string> = {
  online: 'En línea',
  offline: 'Sin conexión',
  unknown: 'Estado desconocido',
};
