import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ContextPanel, ScreenLayout, SectionHeader, TextField } from '@/shared/components';
import { palette, radius, spacing } from '@/shared/theme';

export function AccountDataScreen() {
  const router = useRouter();

  return (
    <ScreenLayout inset="comfortable">
      <SectionHeader
        context="AUTORIDAD · CUENTA"
        title="Datos de mi cuenta"
        description="Consulta la información de tu acceso institucional."
        onBack={() => router.back()}
      />
      {/* SIMULACIÓN: los datos del operador llegarán del backend. */}
      <View style={styles.form}>
        <TextField label="Perfil" value="Operador de seguridad" disabled />
        <TextField
          label="Correo institucional"
          value="operador@institucion.example"

          disabled
        />
        <TextField label="Teléfono" value="Número registrado" disabled />
      </View>
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="Acceso institucional"
        description="Para actualizar los datos de acceso, contacta al administrador de tu institución."
      />
    </ScreenLayout>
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
