import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';

import { BackHeader, Button, FeedbackBanner, TextField } from '@/shared/components';

import { AuthHeading } from '../components/auth-heading';
import { AuthLayout, FlexibleSpace } from '../components/auth-layout';
import { acceptedRecoveryEmailRequest } from '../drafts/recovery-draft';

export function RecoverySentScreen() {
  const router = useRouter();
  const [email] = useState(acceptedRecoveryEmailRequest);

  if (!email) return <Redirect href="/recuperar-acceso" />;

  return (
    <AuthLayout
      actions={
        <Button
          label="Volver a iniciar sesión"
          onPress={() => router.dismissTo('/iniciar-sesion')}
        />
      }
    >
      <BackHeader title="VecindApp Seguro" onBack={() => router.back()} />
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
        value={email}
        disabled
      />
      <FeedbackBanner
        tone="success"
        title="Revisa tu correo"
        description="Si la cuenta existe, recibirás instrucciones."
      />
      <FlexibleSpace />
    </AuthLayout>
  );
}
