import { apiRequest, invalidResponseError } from '@/shared/api';

import {
  toAccount,
  toAuthenticatedSession,
  type Account,
  type AccountDto,
  type AuthenticatedSession,
  type SessionDto,
} from './account';

export type Credentials = { email: string; password: string; remember: boolean };

export type AccountData = { name: string; email: string; phone: string; password: string };

// AUTH-LOGIN
export async function signIn(credentials: Credentials): Promise<AuthenticatedSession> {
  const dto = await apiRequest<SessionDto>('/access/sessions', {
    method: 'POST',
    body: credentials,
    authenticated: false,
  });
  return toAuthenticatedSession(dto);
}

// AUTH-REGISTER-BUSINESS. Los términos se aceptan al confirmar el formulario, como en Figma.
export async function registerBusiness(
  data: AccountData,
  idempotencyKey: string,
): Promise<AuthenticatedSession> {
  const dto = await apiRequest<SessionDto>('/accounts/business', {
    method: 'POST',
    body: { ...data, accepted_terms: true },
    authenticated: false,
    idempotencyKey,
  });
  return toAuthenticatedSession(dto);
}

// AUTH-INVITE
export async function validateInvitation(invitationCode: string): Promise<string> {
  const response = await apiRequest<{ invitation_token?: unknown } | undefined>(
    '/invitations/validate',
    { method: 'POST', body: { invitation_code: invitationCode }, authenticated: false },
  );
  const token = response?.invitation_token;
  if (typeof token !== 'string' || !token) throw invalidResponseError();
  return token;
}

// AUTH-REGISTER-AUTHORITY
export async function registerAuthority(
  data: AccountData & { invitationToken: string },
  idempotencyKey: string,
): Promise<AuthenticatedSession> {
  const { invitationToken, ...account } = data;
  const dto = await apiRequest<SessionDto>('/accounts/authority', {
    method: 'POST',
    body: { ...account, invitation_token: invitationToken },
    authenticated: false,
    idempotencyKey,
  });
  return toAuthenticatedSession(dto);
}

// AUTH-ME
export async function fetchCurrentAccount(): Promise<Account> {
  const { account } = await apiRequest<{ account: AccountDto }>('/me');
  return toAccount(account);
}

const SIGN_OUT_TIMEOUT_MS = 5_000;

// AUTH-LOGOUT
export async function revokeCurrentSession(): Promise<void> {
  await apiRequest<void>('/access/sessions/current', {
    method: 'DELETE',
    timeoutMs: SIGN_OUT_TIMEOUT_MS,
  });
}

// AUTH-RECOVER (contrato 1.3; el backend aún no lo implementa).
export async function requestPasswordRecovery(email: string): Promise<void> {
  const response = await apiRequest<{ status?: unknown } | undefined>('/access/recovery', {
    method: 'POST',
    body: { email },
    authenticated: false,
  });
  if (response?.status !== 'accepted') throw invalidResponseError();
}

export type Preferences = { hideDetails: boolean; sound: boolean; vibration: boolean };

type PreferencesDto = { hide_details: boolean; sound: boolean; vibration: boolean };

const toPreferences = (dto: PreferencesDto): Preferences => ({
  hideDetails: dto.hide_details,
  sound: dto.sound,
  vibration: dto.vibration,
});

// AUTH-ME (preferencias del titular)
export async function fetchPreferences() {
  const { preferences } = await apiRequest<{ preferences: PreferencesDto }>('/me');
  return toPreferences(preferences);
}

// AUTH-PREFS: reemplaza las tres preferencias a la vez.
export async function updatePreferences(preferences: Preferences) {
  const result = await apiRequest<{ preferences: PreferencesDto }>('/me/preferences', {
    method: 'PUT',
    body: {
      hide_details: preferences.hideDetails,
      sound: preferences.sound,
      vibration: preferences.vibration,
    },
  });
  return toPreferences(result.preferences);
}
