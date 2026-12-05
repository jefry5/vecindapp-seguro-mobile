import { Redirect, useRouter } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { useIdempotencyKey } from '@/shared/api';
import { BackHeader } from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import { registerBusiness } from '../api/access-api';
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
import { startSession } from '../session/session-store';
import { useSignedInHomeAtEntry } from '../session/use-signed-in-home';

export function BusinessAccountScreen() {
  const router = useRouter();
  const account = useAccountValues();
  const idempotencyKeyFor = useIdempotencyKey();
  const signedInHome = useSignedInHomeAtEntry();

  const form = useAccessSubmission({
    fields: ACCOUNT_FIELDS,
    validate: () => validateAccount(account.trimmed, 'Escribe el nombre del responsable.'),
    submit: () => registerBusiness(account.trimmed, idempotencyKeyFor(account.trimmed)),
    onSuccess: async (authenticated) => {
      await startSession(authenticated, { persist: true });
      router.replace('/registro/negocio/datos');
    },
  });

  if (signedInHome) return <Redirect href={signedInHome} />;

  return (
    <AccessForm form={form} submitLabel="Crear cuenta" pendingLabel="Creando cuenta…">
      <BackHeader title="VecindApp Seguro" onBack={() => router.back()} />
      <AuthHeading
        eyebrow="NEGOCIO · PASO 2 DE 3"
        title="Crea tu cuenta"
        description="Completa tus datos para crear una cuenta segura."
      />
      <AccountFields
        account={account}
        form={form}
        emailLabel="Correo electrónico"
        emailPlaceholder="nombre@correo.com"
      />
      <FlexibleSpace />
      <Text style={styles.footnote}>
        Al crear tu cuenta aceptas los términos y la política de privacidad.
      </Text>
    </AccessForm>
  );
}

const styles = StyleSheet.create({
  footnote: { ...typography.signalBody13Comfortable, color: palette.neutral[600] },
});
