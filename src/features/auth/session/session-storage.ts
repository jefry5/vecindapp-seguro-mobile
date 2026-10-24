import * as SecureStore from 'expo-secure-store';

import { isAuthenticatedSession, type AuthenticatedSession } from '../api/account';

const STORAGE_KEY = 'vecindapp.session';

// Un fallo del almacenamiento del dispositivo no debe impedir usar la sesión ya obtenida.
async function ignoringStorageFailure(operation: () => Promise<void>) {
  try {
    await operation();
  } catch {
    // La sesión sigue en memoria; solo no sobrevivirá a un reinicio de la app.
  }
}

export async function readStoredSession(): Promise<AuthenticatedSession | null> {
  try {
    const stored = await SecureStore.getItemAsync(STORAGE_KEY);
    const session: unknown = stored ? JSON.parse(stored) : null;
    return isAuthenticatedSession(session) ? session : null;
  } catch {
    return null;
  }
}

export function storeSession({ token, account }: AuthenticatedSession) {
  return ignoringStorageFailure(() =>
    SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify({ token, account })),
  );
}

export function clearStoredSession() {
  return ignoringStorageFailure(() => SecureStore.deleteItemAsync(STORAGE_KEY));
}
