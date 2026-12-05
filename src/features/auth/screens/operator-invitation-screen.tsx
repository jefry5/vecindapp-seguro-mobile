import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';

import { BackHeader, TextField, TextLink } from '@/shared/components';

import { validateInvitation } from '../api/access-api';
import { AccessForm } from '../components/access-form';
import { AuthHeading } from '../components/auth-heading';
import { FlexibleSpace } from '../components/auth-layout';
import { fieldMessages } from '../forms/access-errors';
import { FIELD_MAX_LENGTH, validateFields } from '../forms/field-validation';
import { useAccessSubmission } from '../forms/use-access-submission';
import { keepInvitationToken } from '../drafts/invitation-draft';
import { useSignedInHome } from '../session/use-signed-in-home';

export function OperatorInvitationScreen() {
  const router = useRouter();
  const [invitationCode, setInvitationCode] = useState('');
  const signedInHome = useSignedInHome();

  const form = useAccessSubmission({
    fields: ['invitation_code'],
    validate: () =>
      validateFields(
        { invitation_code: invitationCode },
        { invitation_code: { kind: 'required', message: fieldMessages.invitation_code } },
      ),
    submit: () => validateInvitation(invitationCode.trim()),
    onSuccess: (invitationToken) => {
      keepInvitationToken(invitationToken);
      router.push('/registro/operador/cuenta');
    },
  });

  if (signedInHome) return <Redirect href={signedInHome} />;

  return (
    <AccessForm
      form={form}
      submitLabel="Validar código"
      pendingLabel="Validando…"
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
        eyebrow="OPERADOR · PASO 2 DE 3"
        title="Código de invitación"
        description="Ingresa el código entregado por tu institución."
      />
      <TextField
        label="Código de invitación"
        placeholder="Código institucional"
        autoCapitalize="characters"
        autoCorrect={false}
        value={invitationCode}
        maxLength={FIELD_MAX_LENGTH.invitation_code}
        onChangeText={(value) => {
          setInvitationCode(value);
          form.clearFieldError('invitation_code');
        }}
        error={form.fieldErrors.invitation_code}
        returnKeyType="go"
        onSubmitEditing={form.submit}
      />
      <FlexibleSpace />
    </AccessForm>
  );
}
