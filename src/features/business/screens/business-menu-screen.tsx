import { useRouter } from 'expo-router';

import {
  Avatar,
  BellIcon,
  Button,
  CameraIcon,
  HeroHeader,
  HeroStatus,
  MenuGroup,
  MenuRow,
  ScreenLayout,
  ShieldIcon,
  StoreIcon,
} from '@/shared/components';
import { palette } from '@/shared/theme';

import { useApiQuery } from '@/shared/api';

import { fetchDevicesOverview } from '../api/camera-api';
import { deviceStatusLabels } from '../camera-labels';
import { useCamerasVersion } from '../session/cameras-version';
import { useCurrentBusiness } from '../session/current-business';

const ICON_SIZE = 22;
const ICON_STROKE = 1.8;

export function BusinessMenuScreen() {
  const router = useRouter();
  const business = useCurrentBusiness();
  const businessName = business?.name ?? 'Tu negocio';
  // Se vuelve a consultar al registrar o pausar cámaras.
  const camerasVersion = useCamerasVersion();
  const overview = useApiQuery(
    () => fetchDevicesOverview(business?.id ?? ''),
    business ? `${business.id}@${camerasVersion}` : null,
  );
  const cameraCount = overview.data?.cameraCount ?? 0;
  const deviceValue = overview.error
    ? 'Sin datos'
    : overview.loading && !overview.data
      ? 'Consultando…'
      : overview.data
        ? deviceStatusLabels[overview.data.status]
        : 'Sin equipo';
  const deviceDescription = overview.data
    ? cameraCount === 0
      ? 'Sin cámaras asociadas'
      : `${cameraCount} ${cameraCount === 1 ? 'cámara asociada' : 'cámaras asociadas'}`
    : 'Equipo local y cámaras';
  const iconProps = { color: palette.brand[700], size: ICON_SIZE, strokeWidth: ICON_STROKE };

  return (
    <ScreenLayout
      hero={
        <HeroHeader
          eyebrow="Cuenta responsable"
          title={businessName}
          accessory={<Avatar name={businessName} size="lg" />}
        >
          <HeroStatus
            tone={business?.point ? 'positive' : 'attention'}
            label={business?.point ? 'Ubicación confirmada en el mapa' : 'Ubicación pendiente'}
          />
        </HeroHeader>
      }
      actions={
        <Button
          label="Cerrar sesión"
          variant="secondary"
          onPress={() => router.push('/negocio/cerrar-sesion')}
        />
      }
    >
      <MenuGroup title="Cámaras">
        <MenuRow
          title="Conexión de cámaras"
          description={deviceDescription}
          value={deviceValue}
          valueTone={overview.data?.status === 'online' ? 'positive' : 'attention'}
          icon={<CameraIcon {...iconProps} accentColor={palette.brand[700]} />}
          onPress={() => router.push('/negocio/equipo-local')}
        />
      </MenuGroup>
      <MenuGroup title="Configuración">
        <MenuRow
          title="Datos del establecimiento"
          description="Nombre, categoría y ubicación"
          icon={<StoreIcon {...iconProps} />}
          onPress={() => router.push('/negocio/datos')}
        />
        <MenuRow
          title="Notificaciones"
          description="Permiso del celular y privacidad"
          icon={<BellIcon {...iconProps} />}
          onPress={() => router.push('/negocio/notificaciones')}
        />
        <MenuRow
          title="Ayuda"
          description="Guía para activar el monitoreo"
          icon={<ShieldIcon {...iconProps} />}
          onPress={() => router.push('/negocio/ayuda')}
        />
      </MenuGroup>
    </ScreenLayout>
  );
}
