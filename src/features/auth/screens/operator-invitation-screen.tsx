import { useRouter } from 'expo-router';

import { BackHeader, Button, TextField } from '@/shared/components';

import { AuthHeading } from '../components/auth-heading';
import { AuthLayout, FlexibleSpace } from '../components/auth-layout';
import { TextLink } from '../components/text-link';

export function OperatorInvitationScreen() {
  const router = useRouter();

  return (
    <AuthLayout
      actions={
        <>
          <Button label="Validar código" onPress={() => router.push('/registro/operador/cuenta')} />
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
        eyebrow="OPERADOR · PASO 2"
        title="Código de invitación"
        description="Ingresa el código entregado por tu institución."
      />
      <TextField
        label="Código de invitación"
        placeholder="Código institucional"
        autoCapitalize="characters"
        autoCorrect={false}
      />
      <FlexibleSpace />
    </AuthLayout>
  );
}
