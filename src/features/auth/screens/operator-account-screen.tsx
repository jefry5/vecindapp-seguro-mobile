import { useRouter } from 'expo-router';

import { startSimulatedAuthoritySession } from '@/features/authority';
import { BackHeader, Button, TextField } from '@/shared/components';

import { AuthHeading } from '../components/auth-heading';
import { AuthLayout, FlexibleSpace } from '../components/auth-layout';

export function OperatorAccountScreen() {
  const router = useRouter();

  return (
    <AuthLayout
      actions={
        <Button
          label="Crear cuenta"
          onPress={() => {
            // SIMULACIÓN: el alta del operador se conecta con el contrato de API.
            startSimulatedAuthoritySession('first-use');
            router.replace('/autoridad/inicio');
          }}
        />
      }
    >
      <BackHeader title="VecindApp Seguro" onBack={() => router.back()} />
      <AuthHeading
        eyebrow="OPERADOR · PASO 3"
        title="Datos de tu cuenta"
        description="Completa tus datos para activar el acceso institucional."
      />
      <TextField label="Nombre completo" placeholder="Tu nombre" autoComplete="name" />
      <TextField
        label="Correo institucional"
        placeholder="nombre@institucion.gob.pe"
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
    </AuthLayout>
  );
}
