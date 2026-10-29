import { useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import {
  BellIcon,
  Button,
  ContextPanel,
  RecordCard,
  ScreenLayout,
  SectionHeader,
  StoreIcon,
} from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import { useApiQuery } from '@/shared/api';

import { fetchDevicesOverview } from '../api/camera-api';
import { deviceStatusLabels } from '../camera-labels';
import { useCamerasVersion } from '../session/cameras-version';
import { useCurrentBusiness } from '../session/current-business';

const ICON_SIZE = 24;
const BELL_STROKE = 1.65;
const STORE_STROKE = 2;

export function BusinessMenuScreen() {
  const router = useRouter();
  const business = useCurrentBusiness();
  const businessName = business?.name ?? null;
  // Se vuelve a consultar al registrar o pausar cámaras.
  const camerasVersion = useCamerasVersion();
  const overview = useApiQuery(
    () => fetchDevicesOverview(business?.id ?? ''),
    business ? `${business.id}@${camerasVersion}` : null,
  );
  const cameraCount = overview.data?.cameraCount ?? 0;
  const deviceDescription = overview.error
    ? 'No pudimos consultar el equipo'
    : overview.loading && !overview.data
      ? 'Consultando el equipo'
      : overview.data
        ? `${deviceStatusLabels[overview.data.status]} · ${
            cameraCount === 0
              ? 'sin cámaras asociadas'
              : `${cameraCount} ${cameraCount === 1 ? 'cámara asociada' : 'cámaras asociadas'}`
          }`
        : 'Aún no hay un equipo vinculado';
  const storeIcon = (
    <StoreIcon color={palette.midnight[900]} size={ICON_SIZE} strokeWidth={STORE_STROKE} />
  );

  return (
    <ScreenLayout
      actions={
        <Button
          label="Cerrar sesión"
          variant="secondary"
          onPress={() => router.push('/negocio/cerrar-sesion')}
        />
      }
    >
      <SectionHeader
        context="NEGOCIO · NEGOCIO"
        title="Mi negocio"
        description={`${businessName} · cuenta responsable`}
      />
      <ContextPanel
        tone="dark"
        eyebrow="TU ESPACIO SEGURO"
        title={businessName ?? ''}
        description={
          business?.point ? 'Ubicación confirmada en el mapa' : 'Ubicación pendiente de confirmar'
        }
      />
      <Text accessibilityRole="header" style={styles.groupTitle}>
        Cámaras conectadas
      </Text>
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="Conexión de cámaras"
        description={`${deviceDescription}. Recibes alertas, metadatos y clips de tus cámaras.`}
        onPress={() => router.push('/negocio/equipo-local')}
      />
      <RecordCard
        title="Notificaciones"
        description="Permiso del celular y privacidad de los avisos"
        badge="Configurar"
        icon={<BellIcon color={palette.neutral[500]} size={ICON_SIZE} strokeWidth={BELL_STROKE} />}
        onPress={() => router.push('/negocio/notificaciones')}
      />
      <RecordCard
        title="Datos del establecimiento"
        description="Nombre, categoría y ubicación"
        badge="Configurar"
        icon={storeIcon}
        onPress={() => router.push('/negocio/datos')}
      />
      <RecordCard
        title="Ayuda y configuración"
        description="Guía para activar el monitoreo"
        badge="Configurar"
        icon={storeIcon}
        onPress={() => router.push('/negocio/ayuda')}
      />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  groupTitle: { ...typography.groupTitle18, color: palette.midnight[900] },
});
