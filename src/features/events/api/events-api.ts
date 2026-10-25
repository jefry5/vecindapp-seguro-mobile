import { apiRequest, invalidResponseError } from '@/shared/api';

export type Severity = 'high' | 'medium' | 'low';
export type ReviewStatus = 'pending' | 'confirmed' | 'dismissed';
export type EvidenceStatus = 'processing' | 'available' | 'unavailable';
export type DismissalReason = 'incorrect_detection' | 'no_risk_observed' | 'duplicate' | 'other';

export type EventSummary = {
  id: string;
  type: string;
  severity: Severity;
  reviewStatus: ReviewStatus;
  occurredAt: string;
  version: number;
  camera: { id: string; name: string; zone: string };
  business: { id: string; name: string };
};

export type Decision = {
  outcome: 'confirmed' | 'dismissed';
  actorId: string;
  actorName: string;
  reason: string | null;
  decidedAt: string;
  observation: string | null;
};

export type ActivityEntry = {
  kind: string;
  occurredAt: string;
  actorName: string | null;
  observation: string | null;
  // Solo en decisiones: qué se decidió y con qué motivo.
  outcome: Decision['outcome'] | null;
  reason: string | null;
};

export type EventDetail = EventSummary & {
  evidence: { id: string; status: EvidenceStatus; durationMs: number | null } | null;
  decision: Decision | null;
  businessPoint: { latitude: number; longitude: number } | null;
  businessAddress: string | null;
  activity: ActivityEntry[];
};

export type EvidenceAccess = { mediaUrl: string; mediaType: string; expiresAt: string | null };

export type EventFilters = {
  reviewStatus?: ReviewStatus;
  cameraId?: string;
  limit?: number;
};

type SummaryDto = {
  id: string;
  type: string;
  severity: Severity;
  review_status: ReviewStatus;
  occurred_at: string;
  version: number;
  camera: { id: string; name: string; zone: string };
  business: {
    id: string;
    name: string;
    point?: EventDetail['businessPoint'];
    address_label?: string | null;
  };
};

type DetailDto = {
  event: SummaryDto & {
    evidence: { id: string; status: EvidenceStatus; duration_ms: number | null } | null;
    decision: {
      outcome: Decision['outcome'];
      actor_id: string;
      actor_name: string;
      reason: string | null;
      decided_at: string;
      observation: string | null;
    } | null;
  };
  activity: {
    kind: string;
    occurred_at: string;
    actor_name: string | null;
    observation: string | null;
    outcome?: Decision['outcome'] | null;
    reason?: string | null;
  }[];
};

function toSummary(dto: SummaryDto): EventSummary {
  if (!dto || typeof dto.id !== 'string') throw invalidResponseError();
  return {
    id: dto.id,
    type: dto.type,
    severity: dto.severity,
    reviewStatus: dto.review_status,
    occurredAt: dto.occurred_at,
    version: dto.version,
    camera: dto.camera,
    business: { id: dto.business.id, name: dto.business.name },
  };
}

function query(filters: EventFilters) {
  const params = new URLSearchParams({ limit: String(filters.limit ?? 50) });
  if (filters.reviewStatus) params.set('review_status', filters.reviewStatus);
  if (filters.cameraId) params.set('camera_id', filters.cameraId);
  return params.toString();
}

// EVT-LIST: prioridad alta primero y, dentro de cada prioridad, lo más reciente.
export async function fetchEvents(filters: EventFilters = {}) {
  const { items } = await apiRequest<{ items: SummaryDto[] }>(`/events?${query(filters)}`);
  return items.map(toSummary);
}

// EVT-GET
export async function fetchEvent(eventId: string): Promise<EventDetail> {
  const { event, activity } = await apiRequest<DetailDto>(`/events/${eventId}`);
  return {
    ...toSummary(event),
    evidence: event.evidence && {
      id: event.evidence.id,
      status: event.evidence.status,
      durationMs: event.evidence.duration_ms,
    },
    decision: event.decision && {
      outcome: event.decision.outcome,
      actorId: event.decision.actor_id,
      actorName: event.decision.actor_name,
      reason: event.decision.reason,
      decidedAt: event.decision.decided_at,
      observation: event.decision.observation,
    },
    businessPoint: event.business.point ?? null,
    businessAddress: event.business.address_label ?? null,
    activity: activity.map((entry) => ({
      kind: entry.kind,
      occurredAt: entry.occurred_at,
      actorName: entry.actor_name,
      observation: entry.observation,
      outcome: entry.outcome ?? null,
      reason: entry.reason ?? null,
    })),
  };
}

// EVT-EVIDENCE: URL de reproducción autorizada, posiblemente temporal.
export async function fetchEvidenceAccess(
  eventId: string,
  evidenceId: string,
): Promise<EvidenceAccess> {
  const access = await apiRequest<{
    media_url: string;
    media_type: string;
    expires_at: string | null;
  }>(`/events/${eventId}/evidence/${evidenceId}/access`);
  if (typeof access.media_url !== 'string') throw invalidResponseError();
  return { mediaUrl: access.media_url, mediaType: access.media_type, expiresAt: access.expires_at };
}

export type DecisionInput =
  | { outcome: 'confirmed'; observation?: string }
  | { outcome: 'dismissed'; reason: DismissalReason; observation?: string };

// REV-DECIDE. La primera decisión válida gana: otra autoridad o una versión vieja dan 409.
export async function decideEvent(
  event: { id: string; version: number },
  decision: DecisionInput,
  idempotencyKey: string,
) {
  const result = await apiRequest<{ review_status: ReviewStatus; version: number }>(
    `/events/${event.id}/decisions`,
    { method: 'POST', body: { ...decision, expected_version: event.version }, idempotencyKey },
  );
  return { reviewStatus: result.review_status, version: result.version };
}

// REV-CORRECT: devuelve a pendiente un caso decidido; la decisión anterior queda en la actividad.
export async function correctEvent(
  event: { id: string; version: number },
  reason: string,
  idempotencyKey: string,
) {
  const result = await apiRequest<{ review_status: ReviewStatus; version: number }>(
    `/events/${event.id}/corrections`,
    {
      method: 'POST',
      body: { target_status: 'pending', reason, expected_version: event.version },
      idempotencyKey,
    },
  );
  return { reviewStatus: result.review_status, version: result.version };
}

export type Reviewer = { name: string; since: string };

// REV-PRESENCE: señal de revisión en curso; devuelve a las otras autoridades revisando el evento.
export async function announceReview(eventId: string) {
  const { reviewers } = await apiRequest<{ reviewers: Reviewer[] }>(`/events/${eventId}/presence`, {
    method: 'PUT',
  });
  return reviewers;
}

export async function leaveReview(eventId: string) {
  await apiRequest(`/events/${eventId}/presence`, { method: 'DELETE', timeoutMs: 5_000 });
}
