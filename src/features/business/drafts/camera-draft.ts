import * as SecureStore from 'expo-secure-store';
import { useSyncExternalStore } from 'react';

import { registerSignOutTask } from '@/features/auth';

import type { CameraDraft } from '../api/camera-api';

const PASSWORD_KEY_PREFIX = 'vecindapp.camera.';
// SecureStore no permite listar claves: se guarda qué cámaras tienen contraseña para poder borrarlas.
const PASSWORD_INDEX_KEY = 'vecindapp.camera-passwords';

// Datos del alta de cámara entre pasos (datos → conexión → transmisión). Solo en memoria.
let draft: CameraDraft | null = null;
let password: string | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function keepCameraDraft(next: CameraDraft, nextPassword: string | null = password) {
  draft = next;
  password = nextPassword;
  notify();
}

export function cameraDraft() {
  return draft;
}

// Las pantallas del alta se actualizan cuando otro paso cambia el borrador (p. ej. la conexión).
export function useCameraDraft() {
  return useSyncExternalStore(subscribe, cameraDraft);
}

export function discardCameraDraft() {
  draft = null;
  password = null;
  notify();
}

async function storedCameraIds(): Promise<string[]> {
  const stored = await SecureStore.getItemAsync(PASSWORD_INDEX_KEY);
  const ids: unknown = stored ? JSON.parse(stored) : [];
  return Array.isArray(ids) ? ids.filter((id): id is string => typeof id === 'string') : [];
}

// La contraseña de la cámara nunca sale del dispositivo: la usa solo la app transmisora.
export async function keepCameraPassword(cameraId: string) {
  if (!password) return;
  try {
    await SecureStore.setItemAsync(`${PASSWORD_KEY_PREFIX}${cameraId}`, password);
    const ids = await storedCameraIds();
    if (!ids.includes(cameraId)) {
      await SecureStore.setItemAsync(PASSWORD_INDEX_KEY, JSON.stringify([...ids, cameraId]));
    }
  } catch {
    // Sin almacenamiento seguro, se pedirá de nuevo al configurar la transmisión.
  }
}

// Al cerrar sesión, las contraseñas de las cámaras no quedan para la siguiente cuenta.
async function forgetCameraPasswords() {
  const ids = await storedCameraIds().catch(() => []);
  await Promise.allSettled(
    ids.map((id) => SecureStore.deleteItemAsync(`${PASSWORD_KEY_PREFIX}${id}`)),
  );
  await SecureStore.deleteItemAsync(PASSWORD_INDEX_KEY).catch(() => undefined);
  discardCameraDraft();
}

registerSignOutTask(forgetCameraPasswords);
