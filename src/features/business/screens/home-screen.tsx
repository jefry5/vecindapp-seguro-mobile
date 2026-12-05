import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useSession } from '@/features/auth';

import {
  BrandHeader,
  GuidedStartCard,
  HeroSkeleton,
  QueryFeedback,
  ScreenLayout,
  StartRoadmap,
} from '@/shared/components';
import { palette, spacing, typography } from '@/shared/theme';

import {
  loadCurrentBusiness,
  useBusinessSummary,
  useCurrentBusiness,
} from '../session/current-business';
import { MonitoredHomeScreen } from './monitored-home-screen';
import { BUSINESS_START_TITLE, businessStartStep, businessStartSteps } from '../start-steps';

export function HomeScreen() {
  const router = useRouter();
  const businessName = useCurrentBusiness()?.name ?? null;
  const summary = useBusinessSummary();

  const session = useSession();
  const businessId =
    session.status === 'signed-in' ? (session.account.businessIds[0] ?? null) : null;
  // Con negocio asociado pero sin resumen todavía, los datos están llegando: no se muestra el
  // inicio de configuración (antes aparecía un instante tras iniciar sesión).
  const loading = !!businessId && !summary;
  const slow = useSlowFlag(loading);

  if (summary?.configurationStatus === 'configured') {
    return <MonitoredHomeScreen />;
  }

  if (loading) {
    return (
      <ScreenLayout hero={<HeroSkeleton />}>
        {slow && (
          <QueryFeedback
            loading={false}
            error={slow}
            onRetry={() => void loadCurrentBusiness(businessId).catch(() => undefined)}
          />
        )}
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout>
      <BrandHeader
        subtitle={
          businessName ? `${businessName} · tu negocio` : 'Negocio · configuración pendiente'
        }
      />
      <View style={styles.welcome}>
        <Text accessibilityRole="header" style={styles.title}>
          Empecemos juntos
        </Text>
        <Text style={styles.description}>
          {businessName
            ? 'Conecta tus cámaras para empezar.'
            : 'Tu cuenta está lista. Avanza a tu ritmo.'}
        </Text>
      </View>
      {businessName ? (
        <GuidedStartCard
          eyebrow="TU NEGOCIO YA ESTÁ REGISTRADO"
          title="Activa tu espacio seguro"
          description="Añade tu primera cámara y conéctala para empezar."
          actionLabel="Añadir mi primera cámara"
          onAction={() => router.push('/camaras/como-funciona', { withAnchor: true })}
        />
      ) : (
        <GuidedStartCard
          eyebrow="TU SIGUIENTE PASO"
          title="Dale un lugar a tu seguridad"
          description="Registra tu negocio y ubícalo en el mapa. Tu cuenta ya está lista."
          actionLabel="Registrar mi negocio"
          onAction={() => router.push('/registro/negocio/datos')}
        />
      )}
      <StartRoadmap
        title={BUSINESS_START_TITLE}
        steps={businessStartSteps}
        currentStep={businessStartStep(!!businessName, summary)}
      />
    </ScreenLayout>
  );
}

const SLOW_LOAD_MS = 8000;

// Pasado un tiempo prudente sin datos se ofrece reintentar (la carga no informa su error).
function useSlowFlag(active: boolean) {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (!active) return;
    const timeout = setTimeout(() => setSlow(true), SLOW_LOAD_MS);
    return () => {
      clearTimeout(timeout);
      setSlow(false);
    };
  }, [active]);
  return slow;
}

const styles = StyleSheet.create({
  welcome: { gap: spacing[8] },
  title: { ...typography.heading24, color: palette.midnight[900] },
  description: { ...typography.body14, color: palette.neutral[500] },
});
