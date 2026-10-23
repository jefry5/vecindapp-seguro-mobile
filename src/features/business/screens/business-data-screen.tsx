import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Button, LocationPicker, SectionHeader, TextField } from '@/shared/components';
import { palette, radius, spacing } from '@/shared/theme';

import { BusinessScreen } from '../components/business-screen';
import { useSimulatedBusinessName } from '../simulation/business-session';

export function BusinessDataScreen() {
  const router = useRouter();
  const businessName = useSimulatedBusinessName();

  return (
    <BusinessScreen
      inset="comfortable"
      actions={
        // Sin contrato de API, guardar solo vuelve al menú: no se muestra «Datos actualizados».
        <Button label="Guardar cambios" onPress={() => router.back()} />
      }
    >
      <SectionHeader
        context="NEGOCIO · CUENTA"
        title="Datos de mi negocio"
        description="Actualiza tus datos y confirma la ubicación en el mapa."
        onBack={() => router.back()}
      />
      <View style={styles.form}>
        <TextField
          label="Nombre del negocio"
          placeholder="Nombre comercial"
          defaultValue={businessName ?? undefined}
          density="compact"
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
    </BusinessScreen>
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
