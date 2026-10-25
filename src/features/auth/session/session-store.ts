import { useSyncExternalStore } from 'react';

import { bindApiSession } from '@/shared/api';

import type { Account, AuthenticatedSession } from '../api/account';
import { fetchCurrentAccount, revokeCurrentSession } from '../api/access-api';
import { clearStoredSession, readStoredSession, storeSession } from './session-storage';
import { loadProfileContent, resetProfileContent } from './profile-content';

export type SessionEndReason = 'expired';

export type SessionState =
  | { status: 'restoring' }
  | { status: 'signed-out'; endReason: SessionEndReason | null }
  | { status: 'signed-in'; account: Account; token: string };

type StartOptions = { persist: boolean };

let state: SessionState = { status: 'restoring' };
let restoration: Promise<void> | null = null;
let signingOut = false;
let persisted = false;
const listeners = new Set<() => void>();

function setState(next: SessionState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function currentToken() {
  return state.status === 'signed-in' ? state.token : null;
}

bindApiSession({
  getToken: currentToken,
  // Un 401 solo cierra la sesión con la que se hizo la petición, y no durante un cierre voluntario.
  onUnauthorized: (rejectedToken) => {
    if (!signingOut && rejectedToken === currentToken()) void endSession('expired');
  },
});

function enter(session: AuthenticatedSession) {
  // Primero la sesión: la carga del contenido necesita su token.
  setState({ status: 'signed-in', ...session });
  loadProfileContent(session.account);
}

// Si la sesión terminó mientras se guardaba, se borra lo escrito para no restaurar un token revocado.
async function persistWhileCurrent(session: AuthenticatedSession) {
  if (!persisted) return;
  await storeSession(session);
  if (currentToken() === session.token) return;
  const stored = await readStoredSession();
  if (stored?.token === session.token) await clearStoredSession();
}

export async function startSession(session: AuthenticatedSession, options: StartOptions) {
  persisted = options.persist;
  enter(session);
  await (persisted ? persistWhileCurrent(session) : clearStoredSession());
}

export async function endSession(endReason: SessionEndReason | null = null) {
  if (state.status === 'signed-out') return;
  resetProfileContent();
  setState({ status: 'signed-out', endReason });
  await clearStoredSession();
}

async function refreshAccount(token: string) {
  try {
    const account = await fetchCurrentAccount();
    if (currentToken() !== token || state.status !== 'signed-in') return;
    if (JSON.stringify(account) === JSON.stringify(state.account)) return;
    // Solo se actualiza la cuenta: el contenido simulado ya corresponde a esta sesión.
    const session = { account, token };
    setState({ status: 'signed-in', ...session });
    await persistWhileCurrent(session);
  } catch {
    // Sin conexión se conserva la sesión guardada; un 401 ya la cerró el cliente HTTP.
  }
}

// Tras un cambio de ámbito en el servidor (p. ej. al crear el negocio) se vuelve a leer la cuenta.
export async function reloadSessionAccount() {
  const token = currentToken();
  if (!token) return;
  const account = await fetchCurrentAccount();
  if (currentToken() !== token) return;
  const session = { account, token };
  enter(session);
  await persistWhileCurrent(session);
}

async function restore() {
  const stored = await readStoredSession();
  if (!stored) {
    setState({ status: 'signed-out', endReason: null });
    return;
  }
  persisted = true;
  enter(stored);
  void refreshAccount(stored.token);
}

export function restoreSession() {
  restoration ??= restore().catch(() => setState({ status: 'signed-out', endReason: null }));
  return restoration;
}

const signOutTasks = new Set<() => Promise<void>>();

// Tareas que necesitan la sesión aún vigente (p. ej. dar de baja la suscripción push).
export function registerSignOutTask(task: () => Promise<void>) {
  signOutTasks.add(task);
  return () => signOutTasks.delete(task);
}

export async function signOut() {
  if (signingOut || state.status !== 'signed-in') return;
  signingOut = true;
  try {
    await Promise.allSettled([...signOutTasks].map((task) => task()));
    await revokeCurrentSession();
  } catch {
    // Cerrar sesión no depende de la red: el token se descarta aquí aunque el servidor no responda.
  } finally {
    signingOut = false;
  }
  await endSession();
}

export function acknowledgeSessionEnd() {
  if (state.status === 'signed-out' && state.endReason) {
    setState({ status: 'signed-out', endReason: null });
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function currentSession() {
  return state;
}

export function useSession() {
  return useSyncExternalStore(subscribe, () => state);
}
