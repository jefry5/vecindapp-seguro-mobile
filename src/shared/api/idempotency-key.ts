import { randomUUID } from 'expo-crypto';
import { useRef } from 'react';

// Misma clave mientras no cambie el contenido: el backend reconoce el reintento y no repite el alta.
export function useIdempotencyKey() {
  const current = useRef<{ fingerprint: string; key: string } | null>(null);

  return (payload: unknown) => {
    const fingerprint = JSON.stringify(payload);
    if (current.current?.fingerprint !== fingerprint) {
      current.current = { fingerprint, key: randomUUID() };
    }
    return current.current.key;
  };
}
