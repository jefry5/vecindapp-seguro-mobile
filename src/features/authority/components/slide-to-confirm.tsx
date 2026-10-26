import { useState } from 'react';
import { Animated, PanResponder, StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

import { ArrowRightIcon } from './icons';

const HEIGHT = 64;
const HANDLE_SIZE = 48;
const ARROW_SIZE = 24;
const ARROW_STROKE = 2.4;
const CONFIRM_THRESHOLD = 0.85;

type SlideToConfirmProps = { label: string; disabled?: boolean; onConfirm: () => void };

// El gesto evita confirmar por un toque accidental; con lector de pantalla basta «activar».
export function SlideToConfirm({ label, disabled = false, onConfirm }: SlideToConfirmProps) {
  const [offset] = useState(() => new Animated.Value(0));
  const [trackWidth, setTrackWidth] = useState(0);
  const maxOffset = Math.max(trackWidth - HANDLE_SIZE - spacing[8] * 2, 1);

  const reset = () => Animated.spring(offset, { toValue: 0, useNativeDriver: true }).start();

  const responder = PanResponder.create({
    onStartShouldSetPanResponder: () => !disabled,
    onMoveShouldSetPanResponder: () => !disabled,
    onPanResponderMove: (_, { dx }) => offset.setValue(Math.min(Math.max(dx, 0), maxOffset)),
    onPanResponderRelease: (_, { dx }) => {
      reset();
      if (dx / maxOffset >= CONFIRM_THRESHOLD) onConfirm();
    },
    onPanResponderTerminate: reset,
  });

  return (
    <View
      accessible
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint="Desliza a la derecha o activa para confirmar"
      accessibilityState={{ disabled }}
      accessibilityActions={[{ name: 'activate', label }]}
      onAccessibilityAction={() => !disabled && onConfirm()}
      onLayout={(event) => setTrackWidth(event.nativeEvent.layout.width)}
      style={[styles.track, disabled && styles.disabled]}
    >
      <Text style={styles.label}>{label}</Text>
      <Animated.View
        {...responder.panHandlers}
        style={[styles.handle, { transform: [{ translateX: offset }] }]}
      >
        <ArrowRightIcon
          color={palette.midnight[900]}
          size={ARROW_SIZE}
          strokeWidth={ARROW_STROKE}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: HEIGHT,
    justifyContent: 'center',
    borderRadius: radius[16],
    backgroundColor: palette.danger[600],
  },
  disabled: { backgroundColor: palette.neutral[300] },
  handle: {
    position: 'absolute',
    left: spacing[8],
    width: HANDLE_SIZE,
    height: HANDLE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius[12],
    backgroundColor: palette.neutral[0],
  },
  label: {
    ...typography.label14,
    color: palette.neutral[0],
    textAlign: 'center',
    paddingHorizontal: HANDLE_SIZE + spacing[8],
  },
});
