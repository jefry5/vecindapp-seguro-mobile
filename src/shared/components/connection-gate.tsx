import { Modal, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { overlayColors, palette, radius, spacing, typography } from '@/shared/theme';

import { Button } from './button';
import { WifiOffIcon } from './icons';

export type ConnectionGatePresentation = 'modal' | 'fullscreen';
export type ConnectionGateState = 'offline' | 'checking';

type ConnectionGateProps = {
  presentation: ConnectionGatePresentation;
  state: ConnectionGateState;
  onRetry: () => void;
  visible?: boolean;
};

const ICON_TILE_SIZE = 72;
const ICON_SIZE = 36;
const ICON_STROKE = 2.7;

const titles = {
  offline: 'Sin conexión a internet',
  checking: 'Comprobando conexión…',
} as const satisfies Record<ConnectionGateState, string>;

const copy = {
  modal: {
    body: 'Activa Wi-Fi o datos móviles. Cuando vuelva la conexión, retomarás donde estabas.',
    footnote: 'Tu sesión y tus datos se mantienen.',
  },
  fullscreen: {
    body: 'Activa Wi-Fi o datos móviles. Podrás continuar cuando vuelva la conexión.',
    footnote: 'Tus datos introducidos se mantienen.',
  },
} as const satisfies Record<ConnectionGatePresentation, object>;

export function ConnectionGate({
  presentation,
  state,
  onRetry,
  visible = true,
}: ConnectionGateProps) {
  const content = <GateContent presentation={presentation} state={state} onRetry={onRetry} />;

  if (presentation === 'fullscreen') {
    return visible ? <SafeAreaView style={styles.fullscreen}>{content}</SafeAreaView> : null;
  }

  // Sin botón de cerrar: el bloqueo termina solo al volver la conexión.
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={() => undefined}>
      <View style={styles.scrim}>
        <View accessibilityViewIsModal style={styles.card}>
          {content}
        </View>
      </View>
    </Modal>
  );
}

function GateContent({ presentation, state, onRetry }: Omit<ConnectionGateProps, 'visible'>) {
  const isChecking = state === 'checking';
  return (
    <View style={presentation === 'fullscreen' ? styles.fullscreenContent : styles.content}>
      <View style={styles.iconTile}>
        <WifiOffIcon color={palette.brand[600]} size={ICON_SIZE} strokeWidth={ICON_STROKE} />
      </View>
      <View style={styles.copy}>
        <Text accessibilityRole="header" accessibilityLiveRegion="polite" style={styles.title}>
          {titles[state]}
        </Text>
        <Text style={styles.body}>{copy[presentation].body}</Text>
      </View>
      <View style={styles.actions}>
        <Button
          label={isChecking ? 'Comprobando…' : 'Reintentar'}
          disabled={isChecking}
          accessibilityHint="Vuelve a comprobar la conexión"
          onPress={onRetry}
        />
        <Text style={styles.footnote}>{copy[presentation].footnote}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing[24],
    backgroundColor: overlayColors.blocking,
  },
  card: {
    padding: spacing[24],
    borderRadius: radius.xxl,
    backgroundColor: palette.neutral[0],
  },
  fullscreen: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing[24],
    backgroundColor: palette.neutral[50],
  },
  content: { alignItems: 'center', gap: spacing[20] },
  fullscreenContent: { alignItems: 'center', gap: spacing[20], padding: spacing[24] },
  iconTile: {
    width: ICON_TILE_SIZE,
    height: ICON_TILE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: palette.brand[50],
  },
  copy: { alignItems: 'center', gap: spacing[12] },
  title: { ...typography.heading24, color: palette.midnight[900], textAlign: 'center' },
  body: { ...typography.body14, color: palette.neutral[600], textAlign: 'center' },
  actions: { alignSelf: 'stretch', gap: spacing[12] },
  footnote: {
    ...typography.signalBody13Comfortable,
    color: palette.neutral[600],
    textAlign: 'center',
  },
});
