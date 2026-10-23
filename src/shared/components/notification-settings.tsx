import { useState } from 'react';

import { palette } from '@/shared/theme';

import { Button } from './button';
import { Checkbox } from './checkbox';
import { ContextPanel } from './context-panel';
import { BellIcon } from './icons';
import { RecordCard } from './record-card';
import { ScreenLayout } from './screen-layout';
import { SectionHeader } from './section-header';

type NotificationSettingsProps = {
  context: string;
  previewDescription: string;
  onBack: () => void;
};

const ICON_SIZE = 24;
const ICON_STROKE = 1.65;

export function NotificationSettings({
  context,
  previewDescription,
  onBack,
}: NotificationSettingsProps) {
  const [hideDetails, setHideDetails] = useState(false);

  return (
    <ScreenLayout
      inset="comfortable"
      actions={
        // Sin contrato de API, guardar solo vuelve al menú: no se muestra «Preferencias guardadas».
        <Button label="Guardar preferencias" onPress={onBack} />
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
        // Abrir los ajustes del sistema se integra como capacidad del dispositivo.
        showChevron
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
        onChange={setHideDetails}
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
