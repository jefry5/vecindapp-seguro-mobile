import { FadeIn, FadeInDown, ReduceMotion, ZoomIn } from 'react-native-reanimated';

import { easing, motion } from '@/shared/theme';

// Entradas compartidas. Con «reducir movimiento» activo no hay desplazamiento, solo aparece.
export const toastEntering = FadeInDown.duration(motion.base)
  .easing(easing.out)
  .reduceMotion(ReduceMotion.System);

// Mensajes que aparecen por un cambio de estado (error de un campo, aviso): breve, sin rebote.
export const messageEntering = FadeInDown.duration(motion.fast)
  .withInitialValues({ transform: [{ translateY: -4 }] })
  .easing(easing.out)
  .reduceMotion(ReduceMotion.System);

// Marca que aparece al activar algo pequeño (casilla): desde 0,6, nunca desde cero.
export const markEntering = ZoomIn.withInitialValues({ transform: [{ scale: 0.6 }] })
  .duration(motion.fast)
  .easing(easing.out)
  .reduceMotion(ReduceMotion.System);

export const contentEntering = FadeIn.duration(motion.base)
  .easing(easing.out)
  .reduceMotion(ReduceMotion.System);

// Entrada escalonada para pantallas de primera vez (bienvenida, resultados): cada bloque llega
// un poco después del anterior.
export function heroEntering(order: number) {
  return FadeInDown.duration(motion.slow)
    .delay(order * HERO_STAGGER_MS)
    .easing(easing.out)
    .reduceMotion(ReduceMotion.System);
}

const HERO_STAGGER_MS = 70;
