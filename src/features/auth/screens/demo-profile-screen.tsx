import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { startSimulatedAuthoritySession } from '@/features/authority';
import { SIMULATED_BUSINESS_NAME, startSimulatedSession } from '@/features/business';
import { BackHeader, Button, ShieldIcon, StoreIcon } from '@/shared/components';
import { palette, typography } from '@/shared/theme';

import { AuthHeading } from '../components/auth-heading';
import { AuthLayout, FlexibleSpace } from '../components/auth-layout';
import { RoleCard } from '../components/role-card';

type Profile = 'business' | 'operator';

const STORE_ICON_SIZE = 24;
const SHIELD_ICON_HEIGHT = 22;
const ICON_STROKE = 2;

// SIMULACIÓN sin diseño en Figma: el backend decidirá el rol al iniciar sesión. Mientras tanto,
// este selector permite recorrer la navegación de cada rol.
export function DemoProfileScreen() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);

  const iconColor = (option: Profile) =>
    profile === option ? palette.signal[700] : palette.midnight[900];

  const enter = () => {
    if (profile === 'business') {
      startSimulatedSession(SIMULATED_BUSINESS_NAME, 'monitoring');
      router.replace('/inicio');
    } else if (profile === 'operator') {
      startSimulatedAuthoritySession('assigned');
      router.replace('/autoridad/inicio');
    }
  };

  return (
    <AuthLayout actions={<Button label="Entrar" disabled={!profile} onPress={enter} />}>
      <BackHeader title="VecindApp Seguro" onBack={() => router.back()} />
      <AuthHeading
        eyebrow="DEMOSTRACIÓN"
        title="¿Con qué perfil quieres entrar?"
        description="Elige un perfil para recorrer la app."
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
        Simulación local: no valida tu cuenta ni se conecta con el servidor.
      </Text>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  footnote: { ...typography.signalBody12Relaxed, color: palette.neutral[500] },
});
