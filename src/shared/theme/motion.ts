import { Easing } from 'react-native-reanimated';

// Duraciones y curvas compartidas para que todas las animaciones se sientan de la misma app.
export const motion = {
  // Respuesta a una pulsación.
  press: 120,
  // Cambio de estado pequeño: chip, pestaña, indicador.
  fast: 180,
  // Entrada o salida de un elemento: toast, fila, diálogo.
  base: 240,
  // Superficie grande o entrada de primera vez.
  slow: 360,
  // Escala de un elemento pulsado: perceptible sin parecer que la pantalla se hunde.
  pressedScale: 0.97,
} as const;

// Curvas fuertes de salida; nunca `ease-in` en interfaz (retrasa justo el momento observado).
export const easing = {
  out: Easing.bezier(0.23, 1, 0.32, 1),
  inOut: Easing.bezier(0.77, 0, 0.175, 1),
} as const;
