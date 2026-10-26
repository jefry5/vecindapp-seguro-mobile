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

import { fetchMainDevice } from '../api/camera-api';
import { deviceStatusLabels } from '../camera-labels';
import { useCurrentBusiness } from '../session/current-business';

const ICON_SIZE = 24;
const BELL_STROKE = 1.65;
const STORE_STROKE = 2;

export function BusinessMenuScreen() {
  const router = useRouter();
  const business = useCurrentBusiness();
  const businessName = business?.name ?? null;
  const device = useApiQuery(() => fetchMainDevice(business?.id ?? ''), business?.id ?? null);
  const cameraCount = device.data?.cameras.length ?? 0;
  const deviceDescription = device.error
    ? 'No pudimos consultar el equipo. Toca para reintentar.'
    : device.loading
      ? 'Consultando el equipo…'
      : device.data
        ? `${deviceStatusLabels[device.data.device.status]} · ${
            cameraCount > 0 ? `${cameraCount} cámaras asociadas` : 'sin cámaras asociadas'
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
        Sistema local
      </Text>
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="Dispositivo de análisis"
        description={`${deviceDescription}. La detección se ejecuta en el negocio; la app recibe alertas, metadatos y clips.`}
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
