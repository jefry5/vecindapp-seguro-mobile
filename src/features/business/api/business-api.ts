import { apiRequest, invalidResponseError } from '@/shared/api';

export type Point = { latitude: number; longitude: number };

export type Business = {
  id: string;
  name: string;
  category: string;
  ruc: string | null;
  point: Point | null;
  version: number;
};

export type ConfigurationStatus = 'needs_camera' | 'configured';

export type BusinessSummary = {
  configurationStatus: ConfigurationStatus;
  cameraCount: number;
  monitoredCameraCount: number;
};

export type BusinessData = { name: string; category: string; ruc: string | null };

type BusinessDto = {
  id: string;
  name: string;
  category: string;
  ruc: string | null;
  point: Point | null;
  version: number;
};

function toBusiness(dto: BusinessDto | undefined): Business {
  if (!dto || typeof dto.id !== 'string' || typeof dto.version !== 'number') {
    throw invalidResponseError();
  }
  return {
    id: dto.id,
    name: dto.name,
    category: dto.category,
    ruc: dto.ruc,
    point: dto.point,
    version: dto.version,
  };
}

// CTX-CREATE
export async function createBusiness(data: BusinessData, idempotencyKey: string) {
  const { business } = await apiRequest<{ business: BusinessDto }>('/businesses', {
    method: 'POST',
    body: data,
    idempotencyKey,
  });
  return toBusiness(business);
}

// CTX-GET
export async function fetchBusiness(businessId: string) {
  const { business } = await apiRequest<{ business: BusinessDto }>(`/businesses/${businessId}`);
  return toBusiness(business);
}

// CTX-UPDATE. `ruc: null` lo borra en el servidor.
export async function updateBusiness(business: Business, data: BusinessData) {
  const { business: updated } = await apiRequest<{ business: BusinessDto }>(
    `/businesses/${business.id}`,
    { method: 'PATCH', body: { ...data, expected_version: business.version } },
  );
  return toBusiness(updated);
}

// CTX-LOCATION. Devuelve la versión nueva del negocio.
export async function confirmLocation(business: Business, point: Point) {
  const { version } = await apiRequest<{ version: number }>(`/businesses/${business.id}/location`, {
    method: 'PUT',
    body: { point, confirmed: true, expected_version: business.version },
  });
  return { ...business, point, version };
}

// CTX-HOME
export async function fetchBusinessSummary(businessId: string): Promise<BusinessSummary> {
  const summary = await apiRequest<{
    configuration_status: ConfigurationStatus;
    camera_count: number;
    monitored_camera_count: number | null;
  }>(`/businesses/${businessId}/summary`);
  return {
    configurationStatus: summary.configuration_status,
    cameraCount: summary.camera_count,
    monitoredCameraCount: summary.monitored_camera_count ?? 0,
  };
}
