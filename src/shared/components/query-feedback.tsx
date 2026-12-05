import { Button } from './button';
import { FeedbackBanner } from './feedback-banner';
import { LoadingIndicator } from './loading-indicator';

type QueryFeedbackProps = {
  loading: boolean;
  error: unknown;
  onRetry: () => void;
  loadingLabel?: string;
};

// Carga y error comunes de las pantallas que consultan al backend.
export function QueryFeedback({
  loading,
  error,
  onRetry,
  loadingLabel = 'Cargando',
}: QueryFeedbackProps) {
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
  return loading ? <LoadingIndicator accessibilityLabel={loadingLabel} /> : null;
}
