import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { AppState } from 'react-native';

import { announceReview, leaveReview, type Reviewer } from '@/features/events';

// Menor que el TTL del backend (45 s) para no desaparecer entre señales.
const HEARTBEAT_MS = 20_000;

// Mientras la pantalla está enfocada y la app activa, avisa que esta autoridad revisa el evento
// y devuelve a las demás que lo revisan ahora. Es informativo: no bloquea decidir.
export function useReviewPresence(eventId: string, enabled = true) {
  const [reviewers, setReviewers] = useState<Reviewer[]>([]);

  useFocusEffect(
    useCallback(() => {
      if (!enabled) return;
      let active = true;
      let timer: ReturnType<typeof setInterval> | undefined;
      const beat = () =>
        announceReview(eventId)
          .then((others) => active && setReviewers(others))
          .catch(() => undefined);
      const start = () => {
        void beat();
        timer = setInterval(() => void beat(), HEARTBEAT_MS);
      };
      const stop = () => {
        clearInterval(timer);
        void leaveReview(eventId).catch(() => undefined);
      };
      start();
      const subscription = AppState.addEventListener('change', (state) => {
        clearInterval(timer);
        if (state === 'active') start();
        else stop();
      });
      return () => {
        active = false;
        subscription.remove();
        stop();
        // Fuera de foco la lista dejaría de actualizarse: mejor no mostrar datos viejos.
        setReviewers([]);
      };
    }, [eventId, enabled]),
  );

  return reviewers;
}
