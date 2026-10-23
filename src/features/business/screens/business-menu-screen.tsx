import { useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Button, SectionHeader, StoreIcon } from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import { BusinessScreen } from '../components/business-screen';
import { ContextPanel } from '../components/context-panel';
import { BellIcon } from '../components/icons';
import { RecordCard } from '../components/record-card';
import { useSimulatedBusinessName } from '../simulation/business-session';

const ICON_SIZE = 24;
const BELL_STROKE = 1.65;
const STORE_STROKE = 2;

export function BusinessMenuScreen() {
  const router = useRouter();
  const businessName = useSimulatedBusinessName();
  const storeIcon = (
    <StoreIcon color={palette.midnight[900]} size={ICON_SIZE} strokeWidth={STORE_STROKE} />
  );

  return (
    <BusinessScreen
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
        description={'Dirección registrada · ubicación confirmada\nCuenta activa'}
      />
      <Text accessibilityRole="header" style={styles.groupTitle}>
        Sistema local
      </Text>
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="Dispositivo de análisis"
        description="En línea · sin cámaras asociadas La detección se ejecuta en el negocio; la app recibe alertas, metadatos y clips."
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
    </BusinessScreen>
  );
}

const styles = StyleSheet.create({
  groupTitle: { ...typography.groupTitle18, color: palette.midnight[900] },
});
