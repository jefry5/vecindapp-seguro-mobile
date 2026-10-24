import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, LocationPicker, SectionHeader, TextField } from '@/shared/components';
import { palette, radius, spacing } from '@/shared/theme';

import { AuthLayout } from '../components/auth-layout';
import { applySimulatedBusinessSetup } from '../session/simulated-content';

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
            onPress={() => {
              applySimulatedBusinessSetup(businessName.trim());
              router.replace('/registro/negocio/listo');
            }}
          />
          <Button
            label="Configurar mi negocio después"
            variant="secondary"
            onPress={() => {
              applySimulatedBusinessSetup(null);
              router.replace('/inicio');
            }}
          />
        </>
      }
    >
      <SectionHeader
        context="NEGOCIO · CONFIGURACIÓN"
        title="Registra tu negocio"
        description="Completa los datos y confirma el punto en el mapa."
        onBack={() => router.back()}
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
      <LocationPicker />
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
});
