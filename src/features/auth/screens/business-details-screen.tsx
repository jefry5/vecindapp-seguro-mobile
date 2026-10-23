import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button, SectionHeader, TextField } from '@/shared/components';
import { palette, radius, spacing, typography } from '@/shared/theme';

import { AuthLayout } from '../components/auth-layout';
import { TextLink } from '../components/text-link';

const MAP_HEIGHT = 180;

export function BusinessDetailsScreen() {
  const router = useRouter();
  const [businessName, setBusinessName] = useState('');

  return (
    <AuthLayout
      actions={
        <>
          <Button
            label="Registrar negocio"
            disabled={!businessName.trim()}
            onPress={() => router.replace('/registro/negocio/listo')}
          />
          {/* Lleva al inicio del negocio, que pertenece a otra sección. */}
          <Button label="Configurar mi negocio después" variant="secondary" />
        </>
      }
    >
      <SectionHeader
        context="NEGOCIO · CONFIGURACIÓN"
        title="Registra tu negocio"
        description="Completa los datos y confirma el punto en el mapa."
        onBack={router.back}
      />
      <View style={styles.form}>
        <TextField
          label="Nombre del negocio"
          placeholder="Nombre comercial"
          density="compact"
          value={businessName}
          onChangeText={setBusinessName}
        />
        <TextField
          label="RUC (opcional)"
          placeholder="Número de RUC"
          density="compact"
          keyboardType="number-pad"
        />
        <TextField label="Categoría" placeholder="Seleccionar categoría" density="compact" />
      </View>
      <View style={styles.location}>
        <View style={styles.locationHeading}>
          <Text style={styles.locationLabel}>Ubicación del negocio</Text>
          {/* Ubicación y mapa pendientes de integrar como capacidad del dispositivo. */}
          <View style={styles.locationAction}>
            <TextLink label="Usar mi ubicación" />
          </View>
        </View>
        <View accessibilityLabel="Mapa del negocio" style={styles.map} />
        <Text style={styles.locationHelp}>Toca el mapa para confirmar el punto.</Text>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing[16],
    padding: spacing[16],
    borderRadius: radius[24],
    backgroundColor: palette.neutral[0],
  },
  location: { gap: spacing[6] },
  locationHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[12],
  },
  locationAction: { paddingHorizontal: spacing[20] },
  locationLabel: { ...typography.signalLabel13, color: palette.midnight[900], flexShrink: 1 },
  map: { height: MAP_HEIGHT, borderRadius: radius[14], backgroundColor: palette.neutral[100] },
  locationHelp: { ...typography.signalBody12Relaxed, color: palette.neutral[500] },
});
