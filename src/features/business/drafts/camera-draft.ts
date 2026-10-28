import * as SecureStore from 'expo-secure-store';

import type { CameraDraft } from '../api/camera-api';

// Datos del alta de cámara entre pasos (datos → conexión → transmisión). Solo en memoria.
let draft: CameraDraft | null = null;
let password: string | null = null;

export function keepCameraDraft(next: CameraDraft, nextPassword: string | null = password) {
  draft = next;
  password = nextPassword;
}

export function cameraDraft() {
  return draft;
}

export function discardCameraDraft() {
  draft = null;
  password = null;
}

// La contraseña de la cámara nunca sale del dispositivo: la usa solo la app transmisora.
export async function keepCameraPassword(cameraId: string) {
  if (!password) return;
  try {
    await SecureStore.setItemAsync(`vecindapp.camera.${cameraId}`, password);
  } catch {
    // Sin almacenamiento seguro, se pedirá de nuevo al configurar la transmisión.
  }
}
