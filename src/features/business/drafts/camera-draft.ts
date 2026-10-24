import type { CameraDraft } from '../api/camera-api';

// Datos del paso 1 del alta de cámara, hasta elegir el equipo en el paso 2. Solo en memoria.
let draft: CameraDraft | null = null;

export function keepCameraDraft(next: CameraDraft) {
  draft = next;
}

export function cameraDraft() {
  return draft;
}

export function discardCameraDraft() {
  draft = null;
}
