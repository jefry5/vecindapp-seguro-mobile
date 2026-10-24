import { Linking } from 'react-native';

import { palette } from '@/shared/theme';

import { Button } from './button';
import { Checkbox } from './checkbox';
import { ContextPanel } from './context-panel';
import { FeedbackToast } from './feedback-toast';
import { BellIcon } from './icons';
import { RecordCard } from './record-card';
import { ScreenLayout } from './screen-layout';
import { SectionHeader } from './section-header';

type NotificationSettingsProps = {
  context: string;
  previewDescription: string;
  hideDetails: boolean;
  canSave: boolean;
  saving: boolean;
  failed: boolean;
  onHideDetailsChange: (hideDetails: boolean) => void;
  onSave: () => void;
  onDismissFailure: () => void;
  onBack: () => void;
};

const ICON_SIZE = 24;
const ICON_STROKE = 1.65;

export function NotificationSettings({
  context,
  previewDescription,
  hideDetails,
  canSave,
  saving,
  failed,
  onHideDetailsChange,
  onSave,
  onDismissFailure,
  onBack,
}: NotificationSettingsProps) {
  return (
    <ScreenLayout
      inset="comfortable"
      actions={
        <>
          {failed && (
            <FeedbackToast
              tone="error"
              title="No pudimos guardar tus preferencias"
              description="Revisa tu conexión e inténtalo de nuevo."
              onDismiss={onDismissFailure}
            />
          )}
          <Button
            label={saving ? 'Guardando…' : 'Guardar preferencias'}
            disabled={!canSave || saving}
            onPress={onSave}
          />
        </>
      }
    >
      <SectionHeader
        context={context}
        title="Notificaciones"
        description="Permisos del celular y privacidad de los avisos."
        onBack={onBack}
      />
      <RecordCard
        title="Notificaciones del celular"
        description="¿Rechazaste el permiso? Actívalo en los ajustes del celular."
        badge="Abrir ajustes"
        showChevron
        onPress={() => void Linking.openSettings()}
        icon={<BellIcon color={palette.neutral[500]} size={ICON_SIZE} strokeWidth={ICON_STROKE} />}
      />
      <ContextPanel
        tone="dark"
        eyebrow="NOTIFICACIONES"
        title="Tu privacidad primero"
        description="El aviso puede decir “Atención requerida”. Los detalles y la evidencia se consultan dentro de la app."
      />
      <Checkbox
        label="Ocultar detalles del aviso"
        checked={hideDetails}
        onChange={onHideDetailsChange}
      />
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="Vista previa del aviso"
        description={previewDescription}
      />
    </ScreenLayout>
  );
}
