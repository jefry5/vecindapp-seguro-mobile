import { invalidResponseError } from '@/shared/api';

export const ROLES = ['negocio', 'autoridad'] as const;
export type Role = (typeof ROLES)[number];

export type Account = {
  id: string;
  name: string;
  email: string;
  role: Role;
  businessIds: string[];
  institutionId: string | null;
  regionIds: string[];
  phone: string | null;
  scopeLabel: string | null;
};

export type AccountDto = {
  id: string;
  name: string;
  email: string;
  role: string;
  scope: { business_ids: string[]; institution_id: string | null; region_ids: string[] };
  phone: string | null;
  scope_label: string | null;
};

export type SessionDto = { account: AccountDto; session: string };

export type AuthenticatedSession = { account: Account; token: string };

function isRole(value: unknown): value is Role {
  return ROLES.includes(value as Role);
}

function isOptionalString(value: unknown): value is string | null {
  return value === null || typeof value === 'string';
}

function isStringList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

// Única comprobación de forma, para la cuenta recibida y para la guardada en el dispositivo.
function isAccount(value: unknown): value is Account {
  if (typeof value !== 'object' || value === null) return false;
  const account = value as Record<string, unknown>;
  return (
    typeof account.id === 'string' &&
    typeof account.name === 'string' &&
    typeof account.email === 'string' &&
    isRole(account.role) &&
    isStringList(account.businessIds) &&
    isStringList(account.regionIds) &&
    isOptionalString(account.institutionId) &&
    isOptionalString(account.phone) &&
    isOptionalString(account.scopeLabel)
  );
}

export function toAccount(dto: AccountDto | undefined): Account {
  const account = dto && {
    id: dto.id,
    name: dto.name,
    email: dto.email,
    role: dto.role as Role,
    businessIds: dto.scope?.business_ids,
    institutionId: dto.scope?.institution_id ?? null,
    regionIds: dto.scope?.region_ids,
    phone: dto.phone ?? null,
    scopeLabel: dto.scope_label ?? null,
  };
  if (!isAccount(account)) throw invalidResponseError();
  return account;
}

export function isAuthenticatedSession(value: unknown): value is AuthenticatedSession {
  if (typeof value !== 'object' || value === null) return false;
  const session = value as Record<string, unknown>;
  return typeof session.token === 'string' && session.token !== '' && isAccount(session.account);
}

export function toAuthenticatedSession(dto: SessionDto | undefined): AuthenticatedSession {
  if (!dto || typeof dto.session !== 'string' || !dto.session) throw invalidResponseError();
  return { account: toAccount(dto.account), token: dto.session };
}
