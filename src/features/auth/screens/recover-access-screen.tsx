import { useRouter } from 'expo-router';

import { BackHeader, Button, TextField } from '@/shared/components';

import { AuthHeading } from '../components/auth-heading';
import { AuthLayout, FlexibleSpace } from '../components/auth-layout';
import { TextLink } from '../components/text-link';

export function RecoverAccessScreen() {
  const router = useRouter();

  return (
    <AuthLayout
      actions={
        <>
          <Button
            label="Enviar instrucciones"
            onPress={() => router.push('/recuperar-acceso/enviado')}
          />
          <TextLink
            label="Volver a iniciar sesión"
            weight="medium"
            onPress={() => router.dismissTo('/iniciar-sesion')}
          />
        </>
      }
    >
      <BackHeader title="VecindApp Seguro" onBack={router.back} />
      <AuthHeading
        title="Recupera tu acceso"
        description="Enviaremos instrucciones al correo de tu cuenta."
      />
      <TextField
        label="Correo electrónico"
        placeholder="nombre@correo.com"
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
      />
      <FlexibleSpace />
    </AuthLayout>
  );
}
