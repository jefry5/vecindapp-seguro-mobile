import { useEffect, useRef, useState } from 'react';

type Settled<T> = { request: string; data: T | null; error: unknown };

// La consulta se repite solo al cambiar `key` o al reintentar; `key` null la deja en espera.
export function useApiQuery<T>(fetcher: () => Promise<T>, key: string | null) {
  const latestFetcher = useRef(fetcher);
  const [attempt, setAttempt] = useState(0);
  const [settled, setSettled] = useState<Settled<T>>({ request: '', data: null, error: null });
  const request = key === null ? null : `${key}#${attempt}`;

  useEffect(() => {
    latestFetcher.current = fetcher;
  });

  useEffect(() => {
    if (request === null) return;
    let current = true;
    latestFetcher.current().then(
      (data) => current && setSettled({ request, data, error: null }),
      (error: unknown) => current && setSettled((previous) => ({ ...previous, request, error })),
    );
    return () => {
      current = false;
    };
  }, [request]);

  const answered = settled.request === request;
  return {
    data: settled.data,
    error: answered ? settled.error : null,
    loading: request !== null && !answered,
    reload: () => setAttempt((value) => value + 1),
  };
}
