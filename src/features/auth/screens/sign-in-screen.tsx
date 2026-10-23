import { useRouter } from 'expo-router';
import { useState } from 'react';

import { BackHeader, Button, Checkbox, TextField, TextLink } from '@/shared/components';

import { AuthHeading } from '../components/auth-heading';
import { AuthLayout, FlexibleSpace } from '../components/auth-layout';

export function SignInScreen() {
  const router = useRouter();
  const [keepSession, setKeepSession] = useState(true);

  return (
    <AuthLayout
      actions={
        <>
          <Button
            label="Iniciar sesión"
            // SIMULACIÓN: el backend decidirá el rol; hoy se elige en un selector de demostración.
            onPress={() => router.push('/perfil-demo')}
          />
          <TextLink
            label="¿Primera vez?  Crear cuenta"
            weight="medium"
            onPress={() => router.push('/registro')}
          />
        </>
      }
    >
      <BackHeader title="VecindApp Seguro" onBack={() => router.back()} />
      <AuthHeading title="Bienvenido de nuevo" description="Accede a tu espacio seguro." />
      <FlexibleSpace />
      <TextField
        label="Correo electrónico"
        placeholder="nombre@correo.com"
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
      />
      <TextField label="Contraseña" autoComplete="current-password" secureTextEntry />
      <Checkbox label="Mantener sesión iniciada" checked={keepSession} onChange={setKeepSession} />
      <TextLink
        label="¿Olvidaste tu contraseña?"
        onPress={() => router.push('/recuperar-acceso')}
      />
      <FlexibleSpace />
    </AuthLayout>
  );
}
