import {
  eventTypeLabel,
  formatEventTime,
  isActiveNearbyNotice,
  type NearbyNotice,
} from '@/features/events';
import { AlertCard, RecordCard, ShieldAlertIcon } from '@/shared/components';
import { palette } from '@/shared/theme';

const ICON_SIZE = 24;
const SHIELD_STROKE = 1.8;

const closedBadges = {
  pending: 'Aviso vencido',
  confirmed: 'Confirmado por la autoridad',
  dismissed: 'Descartado por la autoridad',
} as const;

type NearbyNoticeRowProps = { notice: NearbyNotice; onPress: () => void };

export function NearbyNoticeRow({ notice, onPress }: NearbyNoticeRowProps) {
  const description = `Aprox. ${notice.distanceMeters} m · ${formatEventTime(notice.occurredAt)}`;

  if (isActiveNearbyNotice(notice)) {
    return (
      <AlertCard
        priority="high"
        severityLabel="PRIORIDAD ALTA"
        title={eventTypeLabel(notice.type)}
        context="Negocio cercano"
        description={description}
        status="Pendiente de verificación"
        actionLabel="Ver aviso cercano"
        onPress={onPress}
      />
    );
  }

  return (
    <RecordCard
      title={eventTypeLabel(notice.type)}
      context="Negocio cercano"
      description={description}
      badge={closedBadges[notice.reviewStatus]}
      icon={
        <ShieldAlertIcon
          color={palette.neutral[900]}
          size={ICON_SIZE}
          strokeWidth={SHIELD_STROKE}
        />
      }
      onPress={onPress}
    />
  );
}
