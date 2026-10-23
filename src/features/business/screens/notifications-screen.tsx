import { useRouter } from 'expo-router';
import { useState } from 'react';

import { Button, Checkbox, SectionHeader } from '@/shared/components';
import { palette } from '@/shared/theme';

import { BusinessScreen } from '../components/business-screen';
import { ContextPanel } from '../components/context-panel';
import { BellIcon } from '../components/icons';
import { RecordCard } from '../components/record-card';

const ICON_SIZE = 24;
const ICON_STROKE = 1.65;

export function NotificationsScreen() {
  const router = useRouter();
  const [hideDetails, setHideDetails] = useState(false);

  return (
    <BusinessScreen
      inset="comfortable"
      actions={
        // Sin contrato de API, guardar solo vuelve al menú: no se muestra «Preferencias guardadas».
        <Button label="Guardar preferencias" onPress={() => router.back()} />
      }
    >
      <SectionHeader
        context="NEGOCIO · CUENTA"
        title="Notificaciones"
        description="Permisos del celular y privacidad de los avisos."
        onBack={() => router.back()}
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
        description="VecindApp Seguro · Nueva alerta disponible"
      />
    </BusinessScreen>
  );
}
