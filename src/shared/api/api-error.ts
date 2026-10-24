export type ApiErrorKind =
  'http' | 'offline' | 'unreachable' | 'timeout' | 'configuration' | 'invalid-response';

export type ApiFieldIssue = {
  field: string;
  code: string;
};

type ApiErrorInit = {
  kind: ApiErrorKind;
  message: string;
  status?: number;
  code?: string;
  requestId?: string;
  fieldIssues?: ApiFieldIssue[];
};

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status: number | undefined;
  readonly code: string | undefined;
  readonly requestId: string | undefined;
  readonly fieldIssues: readonly ApiFieldIssue[];

  constructor({ kind, message, status, code, requestId, fieldIssues = [] }: ApiErrorInit) {
    super(message);
    this.name = 'ApiError';
    this.kind = kind;
    this.status = status;
    this.code = code;
    this.requestId = requestId;
    this.fieldIssues = fieldIssues;
  }

  issueFor(field: string) {
    return this.fieldIssues.find((issue) => issue.field === field);
  }
}

export function invalidResponseError(status?: number) {
  return new ApiError({
    kind: 'invalid-response',
    status,
    message: 'El servidor respondió en un formato inesperado.',
  });
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}
