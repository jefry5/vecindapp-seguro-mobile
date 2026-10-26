import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { isApiError, useApiQuery } from '@/shared/api';
import { Button, ContextPanel, LoadingIndicator } from '@/shared/components';
import { palette, radius, spacing, typography } from '@/shared/theme';

import { fetchEvidenceAccess, type EventDetail } from '../api/events-api';

const VIDEO_RATIO = 16 / 9;

type EvidencePlayerProps = { eventId: string; evidence: EventDetail['evidence'] };

export function EvidencePlayer({ eventId, evidence }: EvidencePlayerProps) {
  const playable = evidence?.status === 'available';
  const access = useApiQuery(
    () => fetchEvidenceAccess(eventId, evidence?.id ?? ''),
    playable && evidence ? `${eventId}/${evidence.id}` : null,
  );
  // Una URL temporal vencida falla al cargar: se renueva una vez sola; si vuelve a fallar, se
  // ofrece reintentar en vez de pedir accesos sin fin.
  const [renewed, setRenewed] = useState(false);
  const [playbackFailed, setPlaybackFailed] = useState(false);

  const handlePlaybackError = () => {
    if (renewed) return setPlaybackFailed(true);
    setRenewed(true);
    access.reload();
  };

  const retry = () => {
    setRenewed(false);
    setPlaybackFailed(false);
    access.reload();
  };

  if (!evidence || evidence.status === 'unavailable' || isMissing(access.error)) {
    return (
      <ContextPanel
        tone="light"
        eyebrow="EVIDENCIA"
        title="Clip no disponible"
        description="Este evento no tiene un clip que se pueda reproducir."
      />
    );
  }
  if (evidence.status === 'processing' || isProcessing(access.error)) {
    return (
      <ContextPanel
        tone="light"
        eyebrow="EVIDENCIA"
        title="El clip se está procesando"
        description="Vuelve a consultarlo en unos minutos."
      />
    );
  }
  if (access.error || playbackFailed) {
    return (
      <View style={styles.message}>
        <Text style={styles.messageText}>
          {playbackFailed ? 'No pudimos reproducir el clip.' : 'No pudimos cargar el clip.'}
        </Text>
        <Button label="Reintentar" variant="secondary" onPress={retry} />
      </View>
    );
  }
  if (!access.data) return <LoadingIndicator accessibilityLabel="Cargando clip" />;

  return <ClipVideo url={access.data.mediaUrl} onError={handlePlaybackError} />;
}

// 409: aún se procesa; 503 o EVIDENCE_UNAVAILABLE: no hay clip.
function isProcessing(error: unknown) {
  return isApiError(error) && error.status === 409;
}

function isMissing(error: unknown) {
  return isApiError(error) && (error.status === 503 || error.code === 'EVIDENCE_UNAVAILABLE');
}

function ClipVideo({ url, onError }: { url: string; onError: () => void }) {
  const player = useVideoPlayer(url);
  const { status } = useEvent(player, 'statusChange', { status: player.status });

  useEffect(() => {
    if (status === 'error') onError();
  }, [status, onError]);

  return (
    <VideoView
      accessibilityLabel="Clip de evidencia"
      player={player}
      nativeControls
      contentFit="contain"
      style={styles.video}
    />
  );
}

const styles = StyleSheet.create({
  video: {
    width: '100%',
    aspectRatio: VIDEO_RATIO,
    borderRadius: radius[16],
    backgroundColor: palette.midnight[900],
  },
  message: { gap: spacing[12] },
  messageText: { ...typography.body14, color: palette.neutral[500] },
});
