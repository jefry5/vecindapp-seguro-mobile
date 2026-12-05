import { Redirect, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import { BackHeader, Checkbox, FeedbackBanner, TextField, TextLink } from '@/shared/components';

import { signIn } from '../api/access-api';
import { AccessForm } from '../components/access-form';
import { AuthHeading } from '../components/auth-heading';
import { FlexibleSpace } from '../components/auth-layout';
import { fieldMessages, SERVICE_UNAVAILABLE, SESSION_EXPIRED } from '../forms/access-errors';
import { FIELD_MAX_LENGTH, validateFields } from '../forms/field-validation';
import { useAccessSubmission } from '../forms/use-access-submission';
import { acknowledgeSessionEnd, startSession, useSession } from '../session/session-store';
import { useSignedInHome } from '../session/use-signed-in-home';

export function SignInScreen() {
  const router = useRouter();
  const session = useSession();
  const signedInHome = useSignedInHome();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [keepSession, setKeepSession] = useState(true);

  const form = useAccessSubmission({
    fields: ['email', 'password'],
    validate: () =>
      validateFields(
        { email, password },
        {
          email: { kind: 'email', message: fieldMessages.email },
          password: { kind: 'nonEmpty', message: 'Escribe tu contraseña.' },
        },
      ),
    submit: () => signIn({ email: email.trim(), password, remember: keepSession }),
    onSuccess: (authenticated) => startSession(authenticated, { persist: keepSession }),
  });

  const { showFeedback } = form;
  const sessionExpired = session.status === 'signed-out' && session.endReason === 'expired';
  useEffect(() => {
    if (!sessionExpired) return;
    showFeedback(SESSION_EXPIRED);
    acknowledgeSessionEnd();
  }, [sessionExpired, showFeedback]);

  if (signedInHome) return <Redirect href={signedInHome} />;

  return (
    <AccessForm
      form={form}
      submitLabel={form.feedback === SERVICE_UNAVAILABLE ? 'Reintentar' : 'Iniciar sesión'}
      pendingLabel="Ingresando…"
      showPendingIndicator
      secondaryActions={
        <TextLink
          lead="¿Primera vez?"
          label="Crear cuenta"
          weight="medium"
          onPress={() => router.push('/registro')}
        />
      }
    >
      <BackHeader title="VecindApp Seguro" onBack={() => router.back()} />
      <AuthHeading title="Bienvenido de nuevo" description="Accede a tu espacio seguro." />
      <FlexibleSpace />
      {form.pending && (
        <FeedbackBanner
          tone="info"
          title="Comprobando acceso"
          description="Estamos verificando tus datos de manera segura."
        />
      )}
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
      />
      <TextField
        label="Contraseña"
        autoComplete="current-password"
        secureTextEntry
        value={password}
        maxLength={FIELD_MAX_LENGTH.password}
        onChangeText={(value) => {
          setPassword(value);
          form.clearFieldError('password');
        }}
        error={form.fieldErrors.password}
        returnKeyType="go"
        onSubmitEditing={form.submit}
      />
      <Checkbox label="Mantener sesión iniciada" checked={keepSession} onChange={setKeepSession} />
      <TextLink
        label="¿Olvidaste tu contraseña?"
        onPress={() => router.push('/recuperar-acceso')}
      />
      <FlexibleSpace />
    </AccessForm>
  );
}
