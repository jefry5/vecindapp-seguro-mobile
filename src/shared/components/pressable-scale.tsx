import { useState, type ReactNode } from 'react';
import {
  Pressable,
  type GestureResponderEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { easing, motion } from '@/shared/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type PressState = { pressed: boolean };

export type PressableScaleProps = Omit<PressableProps, 'style' | 'children'> & {
  style?: StyleProp<ViewStyle> | ((state: PressState) => StyleProp<ViewStyle>);
  children?: ReactNode | ((state: PressState) => ReactNode);
  // Las filas a todo el ancho no escalan (parecería que se hunde la pantalla): solo cambian de fondo.
  scaleTo?: number;
};

// Respuesta al tocar: se encoge al apoyar el dedo (no al soltarlo) y vuelve al soltar.
export function PressableScale({
  style,
  children,
  scaleTo = motion.pressedScale,
  onPressIn,
  onPressOut,
  disabled,
  ...pressableProps
}: PressableScaleProps) {
  const [pressed, setPressed] = useState(false);
  const scale = useSharedValue(1);
  const reducedMotion = useReducedMotion();
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  function handlePressIn(event: GestureResponderEvent) {
    setPressed(true);
    if (!reducedMotion && scaleTo !== 1) {
      scale.set(withTiming(scaleTo, { duration: motion.press, easing: easing.out }));
    }
    onPressIn?.(event);
  }

  function handlePressOut(event: GestureResponderEvent) {
    setPressed(false);
    scale.set(withTiming(1, { duration: motion.fast, easing: easing.out }));
    onPressOut?.(event);
  }

  const state = { pressed };
  return (
    <AnimatedPressable
      {...pressableProps}
      disabled={disabled}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      pressRetentionOffset={PRESS_RETENTION}
      style={[typeof style === 'function' ? style(state) : style, animatedStyle]}
    >
      {typeof children === 'function' ? children(state) : children}
    </AnimatedPressable>
  );
}

// Un dedo que se desliza unos píxeles no cancela la pulsación que el usuario quería.
const PRESS_RETENTION = { top: 16, bottom: 16, left: 16, right: 16 };
