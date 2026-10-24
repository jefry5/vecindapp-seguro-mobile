import { apiRequest, invalidResponseError } from '@/shared/api';

import type { ReviewStatus, Severity } from './events-api';

// Proyección limitada para vecinos: sin clip, sin negocio de origen ni ubicación exacta.
export type NearbyNotice = {
  eventId: string;
  type: string;
  severity: Severity;
  reviewStatus: ReviewStatus;
  active: boolean;
  distanceMeters: number;
  occurredAt: string;
  acknowledgedAt: string | null;
};

type NearbyNoticeDto = {
  event_id: string;
  type: string;
  severity: Severity;
  review_status: ReviewStatus;
  activity_status: 'active' | 'expired';
  distance_m: number;
  occurred_at: string;
  acknowledged_at: string | null;
};

function toNearbyNotice(dto: NearbyNoticeDto | undefined): NearbyNotice {
  if (!dto || typeof dto.event_id !== 'string') throw invalidResponseError();
  return {
    eventId: dto.event_id,
    type: dto.type,
    severity: dto.severity,
    reviewStatus: dto.review_status,
    active: dto.activity_status === 'active',
    distanceMeters: Math.round(dto.distance_m),
    occurredAt: dto.occurred_at,
    acknowledgedAt: dto.acknowledged_at,
  };
}

// NTF-LIST con kind=nearby
export async function fetchNearbyNotices() {
  const { items } = await apiRequest<{ items: NearbyNoticeDto[] }>(
    '/me/notices?kind=nearby&limit=100',
  );
  return items.map(toNearbyNotice);
}

// NTF-GET
export async function fetchNearbyNotice(eventId: string) {
  const { notice } = await apiRequest<{ notice: NearbyNoticeDto }>(`/me/notices/${eventId}`);
  return toNearbyNotice(notice);
}

// NTF-ACK: «Entendido» solo registra la lectura; repetirlo conserva la primera hora.
export async function acknowledgeNotice(eventId: string) {
  const { acknowledged_at } = await apiRequest<{ acknowledged_at: string }>(
    `/me/notices/${eventId}/acknowledgment`,
    { method: 'PUT' },
  );
  return acknowledged_at;
}

export function isActiveNearbyNotice(notice: NearbyNotice) {
  return notice.active && notice.reviewStatus === 'pending';
}
