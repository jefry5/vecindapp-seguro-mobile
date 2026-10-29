import { apiRequest, invalidResponseError } from '@/shared/api';

export const EQUIPMENT_TYPES = ['ip', 'dvr', 'nvr'] as const;
export type EquipmentType = (typeof EQUIPMENT_TYPES)[number];
export type MonitoringStatus = 'pending' | 'monitored' | 'offline' | 'unknown';
export type DeviceStatus = 'online' | 'offline' | 'unknown';
export type TransmissionStatus = 'active' | 'paused';

// Dirección de red de la cámara. La contraseña nunca se envía al backend.
export type CameraConnection = {
  host: string;
  port: number;
  path: string | null;
  username: string | null;
};

export type Camera = {
  id: string;
  deviceId: string;
  name: string;
  equipmentType: EquipmentType;
  channel: string | null;
  zone: string;
  monitoringStatus: MonitoringStatus;
  lastActivityAt: string | null;
  connection: CameraConnection | null;
  transmissionStatus: TransmissionStatus;
};

export type Device = { id: string; name: string; status: DeviceStatus };

export type DeviceDetail = {
  device: Device;
  cameras: { id: string; name: string; zone: string }[];
};

export type CameraDraft = {
  name: string;
  equipmentType: EquipmentType;
  channel: string | null;
  zone: string;
  connection: CameraConnection | null;
};

type CameraDto = {
  id: string;
  device_id: string;
  name: string;
  equipment_type: EquipmentType;
  channel: string | null;
  zone: string;
  monitoring_status: MonitoringStatus;
  last_activity_at: string | null;
  connection: CameraConnection | null;
  transmission_status: TransmissionStatus;
};

const PAGE_LIMIT = 100;

function toCamera(dto: CameraDto | undefined): Camera {
  if (!dto || typeof dto.id !== 'string') throw invalidResponseError();
  return {
    id: dto.id,
    deviceId: dto.device_id,
    name: dto.name,
    equipmentType: dto.equipment_type,
    channel: dto.channel,
    zone: dto.zone,
    monitoringStatus: dto.monitoring_status,
    lastActivityAt: dto.last_activity_at,
    connection: dto.connection,
    transmissionStatus: dto.transmission_status,
  };
}

// CTX-CAMERAS. Un negocio tiene pocas cámaras: se pide una sola página amplia.
export async function fetchCameras(businessId: string) {
  const { items } = await apiRequest<{ items: CameraDto[] }>(
    `/businesses/${businessId}/cameras?limit=${PAGE_LIMIT}`,
  );
  return items.map(toCamera);
}

// CTX-CAMERA-GET
export async function fetchCamera(businessId: string, cameraId: string) {
  const { camera } = await apiRequest<{ camera: CameraDto }>(
    `/businesses/${businessId}/cameras/${cameraId}`,
  );
  return toCamera(camera);
}

// CTX-REGISTER-CAMERA. Sin equipo (`null`), el backend asigna la app del negocio como transmisor.
export async function registerCamera(
  businessId: string,
  deviceId: string | null,
  draft: CameraDraft,
  idempotencyKey: string,
) {
  const { camera } = await apiRequest<{ camera: CameraDto }>(`/businesses/${businessId}/cameras`, {
    method: 'POST',
    body: {
      device_id: deviceId,
      name: draft.name,
      equipment_type: draft.equipmentType,
      channel: draft.channel,
      zone: draft.zone,
      connection: draft.connection,
    },
    idempotencyKey,
  });
  return toCamera(camera);
}

// CTX-CAMERA-TRANSMISSION. Pausar o reanudar es idempotente en el backend.
export async function setCameraTransmission(
  businessId: string,
  cameraId: string,
  transmissionStatus: TransmissionStatus,
) {
  const { camera } = await apiRequest<{ camera: CameraDto }>(
    `/businesses/${businessId}/cameras/${cameraId}/transmission`,
    { method: 'PATCH', body: { transmission_status: transmissionStatus } },
  );
  return toCamera(camera);
}

// CTX-DEVICES
export async function fetchDevices(businessId: string): Promise<Device[]> {
  const { items } = await apiRequest<{ items: Device[] }>(`/businesses/${businessId}/devices`);
  return items.map(({ id, name, status }) => ({ id, name, status }));
}

// CTX-DEVICE-GET
export async function fetchDevice(businessId: string, deviceId: string) {
  const detail = await apiRequest<DeviceDetail>(`/businesses/${businessId}/devices/${deviceId}`);
  return {
    device: { id: detail.device.id, name: detail.device.name, status: detail.device.status },
    cameras: detail.cameras,
  };
}

// Un estado de equipo por negocio: en línea si alguno lo está; si no, sin conexión si alguno
// lo reporta; si no, desconocido.
function overallStatus(devices: Device[]): DeviceStatus {
  if (devices.some((device) => device.status === 'online')) return 'online';
  if (devices.some((device) => device.status === 'offline')) return 'offline';
  return 'unknown';
}

// El diseño muestra un único equipo: el que está en línea o, si ninguno, el primero.
export async function fetchMainDevice(businessId: string) {
  const devices = await fetchDevices(businessId);
  const main = devices.find((device) => device.status === 'online') ?? devices[0];
  return main ? fetchDevice(businessId, main.id) : null;
}

// Resumen para «Mi negocio»: estado de los equipos y cámaras de todo el negocio.
export async function fetchDevicesOverview(businessId: string) {
  const [devices, cameras] = await Promise.all([
    fetchDevices(businessId),
    fetchCameras(businessId),
  ]);
  if (devices.length === 0) return null;
  return { status: overallStatus(devices), cameraCount: cameras.length };
}
