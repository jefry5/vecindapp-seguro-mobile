import { useEffect, useState } from 'react';
import {
  AccessibilityInfo,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import Animated from 'react-native-reanimated';

import { palette, radius, spacing, typography } from '@/shared/theme';

import { messageEntering } from './entering';

export type TextFieldDensity = 'standard' | 'compact';

type TextFieldProps = Omit<TextInputProps, 'style' | 'editable'> & {
  label: string;
  error?: string | null;
  // Ayuda breve bajo el campo; el error la reemplaza.
  hint?: string;
  disabled?: boolean;
  density?: TextFieldDensity;
};

const MULTILINE_MIN_HEIGHT = 112;

const densityStyles = {
  standard: { gap: spacing[7], height: 52, label: typography.signalLabel15 },
  compact: { gap: spacing[6], height: 48, label: typography.signalLabel13 },
} as const;

export function TextField({
  label,
  error,
  hint,
  disabled = false,
  density = 'standard',
  onFocus,
  onBlur,
  ...inputProps
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const densityStyle = densityStyles[density];

  // accessibilityLiveRegion solo existe en Android; el anuncio llega también a VoiceOver.
  useEffect(() => {
    if (error) AccessibilityInfo.announceForAccessibility(`${label}: ${error}`);
  }, [error, label]);

  const borderStyle = disabled
    ? styles.disabled
    : error
      ? styles.invalid
      : focused
        ? styles.focused
        : null;

  return (
    <View style={{ gap: densityStyle.gap }}>
      <Text style={[densityStyle.label, styles.label]}>{label}</Text>
      <View
        style={[
          styles.container,
          // El campo multilínea crece con el texto en vez de recortarlo a una sola línea.
          inputProps.multiline
            ? { minHeight: MULTILINE_MIN_HEIGHT, paddingVertical: spacing[12] }
            : { height: densityStyle.height },
          borderStyle,
        ]}
      >
        <TextInput
          accessibilityLabel={label}
          accessibilityHint={error ?? hint}
          accessibilityState={{ disabled }}
          editable={!disabled}
          placeholderTextColor={palette.neutral[500]}
          style={[styles.input, inputProps.multiline && styles.multilineInput]}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          {...inputProps}
        />
      </View>
      {error ? (
        <Animated.View entering={messageEntering}>
          <Text style={styles.error}>{error}</Text>
        </Animated.View>
      ) : hint ? (
        <Text style={styles.hint}>{hint}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { color: palette.neutral[700] },
  container: {
    justifyContent: 'center',
    paddingHorizontal: spacing[16],
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: palette.neutral[200],
    backgroundColor: palette.neutral[0],
  },
  // Anillo exterior en vez de engrosar el borde: el texto no se desplaza al enfocar.
  focused: { borderColor: palette.brand[600], boxShadow: `0px 0px 0px 3px ${palette.brand[100]}` },
  invalid: { borderColor: palette.danger[600], boxShadow: `0px 0px 0px 3px ${palette.danger[50]}` },
  disabled: { backgroundColor: palette.neutral[100] },
  multilineInput: { flex: 0, textAlignVertical: 'top' },
  input: { ...typography.signalBody15, flex: 1, color: palette.neutral[900], padding: 0 },
  error: { ...typography.signalBody12Relaxed, color: palette.danger[600] },
  hint: { ...typography.signalBody12Relaxed, color: palette.neutral[500] },
});
