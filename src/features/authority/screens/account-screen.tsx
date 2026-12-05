import { useRouter } from 'expo-router';

import { useSession } from '@/features/auth';
import {
  Avatar,
  BellIcon,
  Button,
  HeroHeader,
  MenuGroup,
  MenuRow,
  ScreenLayout,
  ShieldIcon,
} from '@/shared/components';
import { palette } from '@/shared/theme';

const ICON_SIZE = 22;
const ICON_STROKE = 1.8;

export function AccountScreen() {
  const router = useRouter();
  const session = useSession();
  const name = session.status === 'signed-in' ? session.account.name : 'Operador';
  const iconProps = { color: palette.brand[700], size: ICON_SIZE, strokeWidth: ICON_STROKE };

  return (
    <ScreenLayout
      inset="comfortable"
      hero={
        <HeroHeader
          eyebrow="ACCESO AUTORIZADO"
          title={name}
          subtitle="Operador de seguridad · revisa las incidencias asignadas por tu institución."
          accessory={<Avatar name={name} size="lg" />}
        />
      }
      actions={
        <Button
          label="Cerrar sesión"
          variant="secondary"
          onPress={() => router.push('/autoridad/cuenta/cerrar-sesion')}
        />
      }
    >
      <MenuGroup title="Tu cuenta">
        <MenuRow
          title="Datos de mi cuenta"
          description="Correo y teléfono registrados"
          icon={<ShieldIcon {...iconProps} />}
          onPress={() => router.push('/autoridad/cuenta/datos')}
        />
        <MenuRow
          title="Notificaciones"
          description="Permiso del celular y privacidad"
          icon={<BellIcon {...iconProps} />}
          onPress={() => router.push('/autoridad/cuenta/notificaciones')}
        />
      </MenuGroup>
      <MenuGroup title="Ayuda">
        <MenuRow
          title="Cómo revisar una incidencia"
          description="Guía de evidencia y evaluación"
          icon={<ShieldIcon {...iconProps} />}
          onPress={() => router.push('/autoridad/guia')}
        />
      </MenuGroup>
    </ScreenLayout>
  );
}
