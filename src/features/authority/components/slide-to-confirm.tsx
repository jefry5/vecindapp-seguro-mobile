import * as Haptics from 'expo-haptics';
import { StyleSheet, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, {
  interpolate,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { palette, radius, spacing, typography } from '@/shared/theme';

import { ArrowRightIcon } from './icons';

const HEIGHT = 64;
const HANDLE_SIZE = 48;
const ARROW_SIZE = 24;
const ARROW_STROKE = 2.4;
const CONFIRM_THRESHOLD = 0.85;
// En reposo el relleno queda oculto bajo el tirador: solo aparece al avanzar.
const FILL_REST_SHIFT = HANDLE_SIZE + spacing[8] * 2;
const SNAP_BACK = { duration: 400, dampingRatio: 0.8, reduceMotion: ReduceMotion.System };

type SlideToConfirmProps = { label: string; disabled?: boolean; onConfirm: () => void };

function confirmWithHaptic(onConfirm: () => void) {
  // Acusa el gesto, no el resultado: el éxito lo dice la respuesta del servidor.
  void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  onConfirm();
}

// El gesto evita confirmar por un toque accidental; con lector de pantalla basta «activar».
// Corre en el hilo de interfaz: el tirador sigue al dedo aunque la app esté ocupada.
export function SlideToConfirm({ label, disabled = false, onConfirm }: SlideToConfirmProps) {
  const offset = useSharedValue(0);
  // En un valor compartido para que el gesto, que vive en el hilo de interfaz, lea el ancho real.
  const maxOffset = useSharedValue(1);

  const pan = usePanGesture({
    enabled: !disabled,
    activeOffsetX: [-8, 8],
    onUpdate: (event) => {
      offset.set(Math.min(Math.max(event.translationX, 0), maxOffset.get()));
    },
    onDeactivate: (event) => {
      // Solo cuenta la distancia: un lanzamiento corto o un gesto cancelado nunca confirman.
      const confirmed = !event.canceled && offset.get() / maxOffset.get() >= CONFIRM_THRESHOLD;
      offset.set(withSpring(0, { ...SNAP_BACK, velocity: event.velocityX }));
      if (confirmed) scheduleOnRN(confirmWithHaptic, onConfirm);
    },
  });

  const handleStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.get() }],
  }));
  // El relleno crece detrás del tirador y la etiqueta se apaga: se ve cuánto falta.
  const fillStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.get() - maxOffset.get() - FILL_REST_SHIFT }],
  }));
  const labelStyle = useAnimatedStyle(() => ({
    opacity: interpolate(offset.get(), [0, maxOffset.get() * 0.6], [1, 0], 'clamp'),
  }));

  return (
    <View
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint="Desliza a la derecha o activa para confirmar"
      accessibilityState={{ disabled }}
      accessibilityActions={[{ name: 'activate', label }]}
      onAccessibilityAction={() => !disabled && onConfirm()}
      onLayout={(event) =>
        maxOffset.set(Math.max(event.nativeEvent.layout.width - HANDLE_SIZE - spacing[8] * 2, 1))
      }
      style={[styles.track, disabled && styles.disabled]}
    >
      <Animated.View style={[styles.fill, fillStyle]} />
      <Animated.Text style={[styles.label, labelStyle]}>{label}</Animated.Text>
      <GestureDetector gesture={pan}>
        <Animated.View style={[styles.handle, handleStyle]}>
          <ArrowRightIcon
            color={disabled ? palette.neutral[500] : palette.danger[600]}
            size={ARROW_SIZE}
            strokeWidth={ARROW_STROKE}
          />
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: HEIGHT,
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: radius.pill,
    backgroundColor: palette.danger[600],
  },
  disabled: { backgroundColor: palette.neutral[300] },
  fill: {
    ...StyleSheet.absoluteFill,
    borderRadius: radius.pill,
    backgroundColor: palette.danger[800],
  },
  handle: {
    position: 'absolute',
    left: spacing[8],
    width: HANDLE_SIZE,
    height: HANDLE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: palette.neutral[0],
    boxShadow: '0px 2px 6px 0px rgba(16, 24, 40, 0.20)',
  },
  label: {
    ...typography.signalLabel15,
    color: palette.neutral[0],
    textAlign: 'center',
    paddingHorizontal: HANDLE_SIZE + spacing[8],
  },
});
