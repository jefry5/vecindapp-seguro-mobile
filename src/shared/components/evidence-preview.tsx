import { Pressable, StyleSheet, Text, View } from 'react-native';

import { palette, radius, spacing, typography } from '@/shared/theme';

import { CameraIcon } from './icons';

type EvidencePreviewProps = {
  title: string;
  clipSeconds: number;
  onPress?: () => void;
};

const POSTER_RATIO = 16 / 9;
const ICON_SIZE = 32;
const ICON_STROKE = 1.65;

const formatDuration = (seconds: number) => `00:${String(seconds).padStart(2, '0')}`;

// Sin imagen ni reproducción: el clip llegará con el contrato de API y la capacidad de video.
export function EvidencePreview({ title, clipSeconds, onPress }: EvidencePreviewProps) {
  const duration = formatDuration(clipSeconds);
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${title}, ${clipSeconds} segundos. Vista previa no disponible.`}
      disabled={!onPress}
      onPress={onPress}
      style={styles.card}
    >
      <View style={styles.poster}>
        <CameraIcon
          color={palette.neutral[300]}
          accentColor={palette.neutral[300]}
          size={ICON_SIZE}
          strokeWidth={ICON_STROKE}
        />
        <Text style={styles.posterLabel}>Vista previa no disponible</Text>
        <View style={styles.duration}>
          <Text style={styles.durationLabel}>{duration}</Text>
        </View>
      </View>
      <View style={styles.metadata}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.caption}>Grabación del evento · No es en vivo</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: palette.neutral[200],
    backgroundColor: palette.neutral[0],
  },
  poster: {
    aspectRatio: POSTER_RATIO,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[8],
    backgroundColor: palette.midnight[900],
  },
  posterLabel: { ...typography.caption12, color: palette.neutral[300] },
  duration: {
    position: 'absolute',
    right: spacing[12],
    bottom: spacing[12],
    paddingVertical: spacing[4],
    paddingHorizontal: spacing[8],
    borderRadius: radius.sm,
    backgroundColor: palette.neutral[700],
  },
  durationLabel: { ...typography.caption12, color: palette.neutral[0] },
  metadata: { gap: spacing[4], padding: spacing[12] },
  title: { ...typography.label14, color: palette.neutral[900] },
  caption: { ...typography.signalBody13Comfortable, color: palette.neutral[600] },
});
