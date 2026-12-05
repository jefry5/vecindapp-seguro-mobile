import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { BackHeader, Button, ShieldIcon, StoreIcon } from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import { AuthHeading } from '../components/auth-heading';
import { AuthLayout, FlexibleSpace } from '../components/auth-layout';
import { RoleCard } from '../components/role-card';
import { useSignedInHome } from '../session/use-signed-in-home';

type Profile = 'business' | 'operator';

const STORE_ICON_SIZE = 24;
const SHIELD_ICON_HEIGHT = 22;
const ICON_STROKE = 2;

const registrationRoutes = {
  business: '/registro/negocio',
  operator: '/registro/operador',
} as const satisfies Record<Profile, string>;

export function ChooseProfileScreen() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const signedInHome = useSignedInHome();

  const iconColor = (option: Profile) =>
    profile === option ? palette.brand[700] : palette.midnight[900];

  if (signedInHome) return <Redirect href={signedInHome} />;

  return (
    <AuthLayout
      actions={
        <Button
          label="Continuar"
          disabled={!profile}
          onPress={() => profile && router.push(registrationRoutes[profile])}
        />
      }
    >
      <BackHeader title="VecindApp Seguro" onBack={() => router.back()} />
      <AuthHeading
        eyebrow="CUENTA · PASO 1 DE 3"
        title="¿Cómo usarás VecindApp?"
        description="Elige tu perfil para continuar."
      />
      <RoleCard
        title="Responsable del negocio"
        description="Recibe alertas de tu establecimiento."
        icon={
          <StoreIcon
            color={iconColor('business')}
            size={STORE_ICON_SIZE}
            strokeWidth={ICON_STROKE}
          />
        }
        selected={profile === 'business'}
        onSelect={() => setProfile('business')}
      />
      <RoleCard
        title="Operador de seguridad"
        description="Revisa y valida posibles incidencias."
        icon={
          <ShieldIcon
            color={iconColor('operator')}
            size={SHIELD_ICON_HEIGHT}
            strokeWidth={ICON_STROKE}
          />
        }
        selected={profile === 'operator'}
        onSelect={() => setProfile('operator')}
      />
      <FlexibleSpace />
      <Text style={styles.footnote}>
        El acceso del operador requiere autorización institucional.
      </Text>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  footnote: { ...typography.signalBody13Comfortable, color: palette.neutral[600] },
});
