import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';

import { isApiError } from '@/shared/api';
import { BackHeader, TextField, TextLink } from '@/shared/components';

import { requestPasswordRecovery } from '../api/access-api';
import { AccessForm } from '../components/access-form';
import { AuthHeading } from '../components/auth-heading';
import { FlexibleSpace } from '../components/auth-layout';
import { fieldMessages, RECOVERY_UNAVAILABLE } from '../forms/access-errors';
import { FIELD_MAX_LENGTH, validateFields } from '../forms/field-validation';
import { keepAcceptedRecoveryEmail } from '../drafts/recovery-draft';
import { useAccessSubmission } from '../forms/use-access-submission';
import { useSignedInHome } from '../session/use-signed-in-home';

const ENDPOINT_MISSING_STATUSES = [404, 405];

export function RecoverAccessScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const signedInHome = useSignedInHome();

  const form = useAccessSubmission({
    fields: ['email'],
    validate: () =>
      validateFields({ email }, { email: { kind: 'email', message: fieldMessages.email } }),
    submit: () => requestPasswordRecovery(email.trim()),
    onSuccess: () => {
      keepAcceptedRecoveryEmail(email.trim());
      router.push('/recuperar-acceso/enviado');
    },
    describeError: (error) =>
      isApiError(error) && ENDPOINT_MISSING_STATUSES.includes(error.status ?? 0)
        ? { type: 'feedback', feedback: RECOVERY_UNAVAILABLE }
        : null,
  });

  if (signedInHome) return <Redirect href={signedInHome} />;

  return (
    <AccessForm
      form={form}
      submitLabel="Enviar instrucciones"
      pendingLabel="Enviando…"
      secondaryActions={
        <TextLink
          label="Volver a iniciar sesión"
          weight="medium"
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
        maxLength={FIELD_MAX_LENGTH.email}
        onChangeText={(value) => {
          setEmail(value);
          form.clearFieldError('email');
        }}
        error={form.fieldErrors.email}
        returnKeyType="send"
        onSubmitEditing={form.submit}
      />
      <FlexibleSpace />
    </AccessForm>
  );
}
