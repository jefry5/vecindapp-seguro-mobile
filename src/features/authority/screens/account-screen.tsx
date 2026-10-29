import { useRouter } from 'expo-router';

import {
  BellIcon,
  Button,
  ContextPanel,
  RecordCard,
  ScreenLayout,
  SectionHeader,
  ShieldIcon,
} from '@/shared/components';
import { palette } from '@/shared/theme';

const ICON_SIZE = 24;
const BELL_STROKE = 1.65;
const SHIELD_HEIGHT = 22;
const SHIELD_STROKE = 2;

export function AccountScreen() {
  const router = useRouter();
  const shieldIcon = (
    <ShieldIcon color={palette.midnight[900]} size={SHIELD_HEIGHT} strokeWidth={SHIELD_STROKE} />
  );

  return (
    <ScreenLayout
      inset="comfortable"
      actions={
        <Button
          label="Cerrar sesión"
          variant="secondary"
          onPress={() => router.push('/autoridad/cuenta/cerrar-sesion')}
        />
      }
    >
      <SectionHeader
        context="AUTORIDAD · CUENTA"
        title="Mi cuenta"
        description="Tu acceso institucional y tus preferencias."
      />
      <ContextPanel
        tone="dark"
        eyebrow="ACCESO AUTORIZADO"
        title="Operador de seguridad"
        description="Tu cuenta permite revisar las incidencias asignadas por tu institución."
      />
      <RecordCard
        title="Datos de mi cuenta"
        description="Correo y teléfono registrados"
        badge="Consultar"
        icon={shieldIcon}
        onPress={() => router.push('/autoridad/cuenta/datos')}
      />
      <RecordCard
        title="Notificaciones"
        description="Permiso del celular y privacidad de los avisos"
        badge="Configurar"
        icon={<BellIcon color={palette.neutral[500]} size={ICON_SIZE} strokeWidth={BELL_STROKE} />}
        onPress={() => router.push('/autoridad/cuenta/notificaciones')}
      />
      <RecordCard
        title="Ayuda para revisar"
        description="Guía de evidencia y evaluación"
        badge="Abrir guía"
        icon={shieldIcon}
        onPress={() => router.push('/autoridad/guia')}
      />
    </ScreenLayout>
  );
}
