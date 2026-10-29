import { Button, FeedbackBanner, LoadingIndicator } from '@/shared/components';

type QueryFeedbackProps = {
  loading: boolean;
  error: unknown;
  onRetry: () => void;
};

// Carga y error comunes de las pantallas que consultan al backend.
export function QueryFeedback({ loading, error, onRetry }: QueryFeedbackProps) {
  if (error) {
    return (
      <>
        <FeedbackBanner
          tone="error"
          title="No pudimos cargar la información"
          description="Revisa tu conexión e inténtalo de nuevo."
        />
        <Button label="Reintentar" variant="secondary" onPress={onRetry} />
      </>
    );
  }
  return loading ? <LoadingIndicator accessibilityLabel="Cargando" /> : null;
}
