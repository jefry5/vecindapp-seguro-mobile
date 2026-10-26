import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { BrandHeader, GuidedStartCard, ScreenLayout, StartRoadmap } from '@/shared/components';
import { palette, spacing, typography } from '@/shared/theme';

import { useBusinessSummary, useCurrentBusiness } from '../session/current-business';
import { MonitoredHomeScreen } from './monitored-home-screen';
import { BUSINESS_START_TITLE, businessStartStep, businessStartSteps } from '../start-steps';

export function HomeScreen() {
  const router = useRouter();
  const businessName = useCurrentBusiness()?.name ?? null;
  const summary = useBusinessSummary();

  if (summary?.configurationStatus === 'configured') {
    return <MonitoredHomeScreen />;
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
            ? 'El análisis del video ocurre en tu negocio.'
            : 'Tu cuenta está lista. Avanza a tu ritmo.'}
        </Text>
      </View>
      {businessName ? (
        <GuidedStartCard
          eyebrow="TU NEGOCIO YA ESTÁ REGISTRADO"
          title="Activa tu espacio seguro"
          description="Añade tu primera cámara y vincula el equipo local para empezar."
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

const styles = StyleSheet.create({
  welcome: { gap: spacing[8] },
  title: { ...typography.heading24, color: palette.midnight[900] },
  description: { ...typography.body14, color: palette.neutral[500] },
});
