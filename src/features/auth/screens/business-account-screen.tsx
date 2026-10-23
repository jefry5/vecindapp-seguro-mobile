import { useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { BackHeader, Button, TextField } from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import { AuthHeading } from '../components/auth-heading';
import { AuthLayout, FlexibleSpace } from '../components/auth-layout';

export function BusinessAccountScreen() {
  const router = useRouter();

  return (
    <AuthLayout
      actions={
        <Button label="Crear cuenta" onPress={() => router.push('/registro/negocio/datos')} />
      }
    >
      <BackHeader title="VecindApp Seguro" onBack={() => router.back()} />
      <AuthHeading
        eyebrow="NEGOCIO · PASO 2"
        title="Crea tu cuenta"
        description="Completa tus datos para crear una cuenta segura."
      />
      <TextField label="Nombre completo" placeholder="Tu nombre" autoComplete="name" />
      <TextField
        label="Correo electrónico"
        placeholder="nombre@correo.com"
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
      />
      <TextField
        label="Teléfono"
        placeholder="+51 987 654 321"
        autoComplete="tel"
        keyboardType="phone-pad"
      />
      <TextField
        label="Contraseña"
        placeholder="Mínimo 8 caracteres"
        autoComplete="new-password"
        secureTextEntry
      />
      <FlexibleSpace />
      <Text style={styles.footnote}>Acepto los términos y la política de privacidad.</Text>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  footnote: { ...typography.signalBody12Relaxed, color: palette.neutral[500] },
});
