import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { useSession } from '@/features/auth';
import { ContextPanel, ScreenLayout, SectionHeader, TextField } from '@/shared/components';
import { palette, radius, spacing } from '@/shared/theme';

export function AccountDataScreen() {
  const router = useRouter();
  const session = useSession();
  const account = session.status === 'signed-in' ? session.account : null;

  return (
    <ScreenLayout inset="comfortable">
      <SectionHeader
        context="AUTORIDAD · CUENTA"
        title="Datos de mi cuenta"
        description="Consulta la información de tu acceso institucional."
        onBack={() => router.back()}
      />
      <View style={styles.form}>
        <TextField label="Nombre" value={account?.name ?? ''} disabled />
        <TextField label="Perfil" value={account?.scopeLabel ?? 'Operador de seguridad'} disabled />
        <TextField label="Correo institucional" value={account?.email ?? ''} disabled />
        <TextField label="Teléfono" value={account?.phone ?? 'Sin teléfono registrado'} disabled />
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
