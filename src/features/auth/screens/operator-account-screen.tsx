import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';

import { useIdempotencyKey } from '@/shared/api';
import { BackHeader } from '@/shared/components';

import { registerAuthority } from '../api/access-api';
import { AccessForm } from '../components/access-form';
import {
  ACCOUNT_FIELDS,
  AccountFields,
  useAccountValues,
  validateAccount,
} from '../components/account-fields';
import { AuthHeading } from '../components/auth-heading';
import { FlexibleSpace } from '../components/auth-layout';
import { useAccessSubmission } from '../forms/use-access-submission';
import { discardInvitationToken, validatedInvitationToken } from '../drafts/invitation-draft';
import { homeHrefFor } from '../session/home-href';
import { startSession } from '../session/session-store';
import { useSignedInHomeAtEntry } from '../session/use-signed-in-home';

export function OperatorAccountScreen() {
  const router = useRouter();
  const account = useAccountValues();
  const idempotencyKeyFor = useIdempotencyKey();
  const signedInHome = useSignedInHomeAtEntry();
  // Se lee una vez: descartarlo tras el alta no debe redirigir esta pantalla de nuevo al código.
  const [invitationToken] = useState(validatedInvitationToken);

  const form = useAccessSubmission({
    fields: ACCOUNT_FIELDS,
    validate: () => validateAccount(account.trimmed, 'Escribe tu nombre completo.'),
    submit: () => {
      const data = { ...account.trimmed, invitationToken: invitationToken ?? '' };
      return registerAuthority(data, idempotencyKeyFor(data));
    },
    onSuccess: async (authenticated) => {
      await startSession(authenticated, { persist: true, isNewAccount: true });
      discardInvitationToken();
      router.replace(homeHrefFor(authenticated.account.role));
    },
  });

  if (signedInHome) return <Redirect href={signedInHome} />;
  if (!invitationToken) return <Redirect href="/registro/operador" />;

  return (
    <AccessForm form={form} submitLabel="Crear cuenta" pendingLabel="Creando cuenta…">
      <BackHeader title="VecindApp Seguro" onBack={() => router.back()} />
      <AuthHeading
        eyebrow="OPERADOR · PASO 3"
        title="Datos de tu cuenta"
        description="Completa tus datos para activar el acceso institucional."
      />
      <AccountFields
        account={account}
        form={form}
        emailLabel="Correo institucional"
        emailPlaceholder="nombre@institucion.gob.pe"
      />
      <FlexibleSpace />
    </AccessForm>
  );
}
