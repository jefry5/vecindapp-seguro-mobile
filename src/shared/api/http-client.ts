import { getNetworkStateAsync } from 'expo-network';

import { ApiError, invalidResponseError, type ApiFieldIssue } from './api-error';

const API_PREFIX = '/api/v1';
const DEFAULT_TIMEOUT_MS = 15_000;

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type RequestOptions = {
  method?: HttpMethod;
  body?: unknown;
  authenticated?: boolean;
  idempotencyKey?: string;
  timeoutMs?: number;
};

type SessionBinding = {
  getToken: () => string | null;
  onUnauthorized: (rejectedToken: string) => void;
};

let sessionBinding: SessionBinding = {
  getToken: () => null,
  onUnauthorized: () => undefined,
};

export function bindApiSession(binding: SessionBinding) {
  sessionBinding = binding;
}

function apiBaseUrl() {
  const baseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim().replace(/\/+$/, '');
  if (!baseUrl) {
    throw new ApiError({
      kind: 'configuration',
      message: 'Falta EXPO_PUBLIC_API_BASE_URL en el archivo .env.',
    });
  }
  return baseUrl;
}

function buildHeaders(token: string | null, idempotencyKey: string | undefined, hasBody: boolean) {
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (hasBody) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  if (idempotencyKey) headers['Idempotency-Key'] = idempotencyKey;
  return headers;
}

// fetch falla igual sin internet que con el servidor caído; el estado del dispositivo los distingue.
async function networkFailure() {
  const state = await getNetworkStateAsync().catch(() => null);
  return state?.isConnected === false
    ? new ApiError({ kind: 'offline', message: 'El dispositivo no tiene conexión.' })
    : new ApiError({ kind: 'unreachable', message: 'No se pudo contactar con el servidor.' });
}

type RawResponse = { status: number; ok: boolean; text: string };

// El tiempo de espera cubre también la lectura del cuerpo, no solo la llegada de las cabeceras.
async function send(url: string, init: RequestInit, timeoutMs: number): Promise<RawResponse> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...init, signal: controller.signal });
    return { status: response.status, ok: response.ok, text: await response.text() };
  } catch {
    throw controller.signal.aborted
      ? new ApiError({ kind: 'timeout', message: 'El servidor tardó demasiado en responder.' })
      : await networkFailure();
  } finally {
    clearTimeout(timeout);
  }
}

// Un error puede llegar con cuerpo no JSON (proxy, límite de peticiones): conserva su estado HTTP.
function errorPayload(text: string): unknown {
  try {
    return text ? JSON.parse(text) : undefined;
  } catch {
    return undefined;
  }
}

function parseJson({ status, text }: RawResponse): unknown {
  if (!text) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    throw invalidResponseError(status);
  }
}

function asFieldIssues(value: unknown): ApiFieldIssue[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item: unknown) => {
    if (typeof item !== 'object' || item === null) return [];
    const { field, code } = item as Record<string, unknown>;
    return typeof field === 'string' && typeof code === 'string' ? [{ field, code }] : [];
  });
}

function toHttpError(status: number, body: unknown) {
  const payload =
    typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {};
  return new ApiError({
    kind: 'http',
    status,
    code: typeof payload.code === 'string' ? payload.code : undefined,
    message: typeof payload.message === 'string' ? payload.message : `Error HTTP ${status}.`,
    requestId: typeof payload.request_id === 'string' ? payload.request_id : undefined,
    fieldIssues: asFieldIssues(payload.details),
  });
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const {
    method = 'GET',
    body,
    authenticated = true,
    idempotencyKey,
    timeoutMs = DEFAULT_TIMEOUT_MS,
  } = options;
  const token = authenticated ? sessionBinding.getToken() : null;
  const hasBody = body !== undefined;

  const response = await send(
    `${apiBaseUrl()}${API_PREFIX}${path}`,
    {
      method,
      headers: buildHeaders(token, idempotencyKey, hasBody),
      body: hasBody ? JSON.stringify(body) : undefined,
    },
    timeoutMs,
  );

  if (response.status === 401 && token) sessionBinding.onUnauthorized(token);

  if (response.ok) return parseJson(response) as T;
  throw toHttpError(response.status, errorPayload(response.text));
}
