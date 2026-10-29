import {
  eventTypeLabel,
  formatEventTime,
  reviewStatusLabels,
  severityLabels,
  type EventSummary,
} from '@/features/events';
import { AlertCard, BellIcon, RecordCard } from '@/shared/components';
import { palette } from '@/shared/theme';

const ICON_SIZE = 24;
const ICON_STROKE = 1.65;

type EventRowProps = { event: EventSummary; context?: string; onPress: () => void };

// Un evento pendiente se destaca como alerta; uno revisado queda como registro.
export function EventRow({ event, context, onPress }: EventRowProps) {
  const description = `${event.camera.name} · ${formatEventTime(event.occurredAt)}`;

  if (event.reviewStatus === 'pending') {
    return (
      <AlertCard
        priority={event.severity === 'high' ? 'high' : 'medium'}
        severityLabel={severityLabels[event.severity]}
        title={eventTypeLabel(event.type)}
        context={context}
        description={description}
        status={reviewStatusLabels.pending}
        actionLabel="Ver detalles"
        onPress={onPress}
      />
    );
  }

  return (
    <RecordCard
      title={eventTypeLabel(event.type)}
      context={context}
      description={description}
      badge={reviewStatusLabels[event.reviewStatus]}
      tone={event.reviewStatus === 'confirmed' ? 'positive' : 'neutral'}
      icon={<BellIcon color={palette.neutral[500]} size={ICON_SIZE} strokeWidth={ICON_STROKE} />}
      onPress={onPress}
    />
  );
}
