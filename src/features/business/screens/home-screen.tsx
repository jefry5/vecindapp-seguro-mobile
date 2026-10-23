import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { palette, spacing, typography } from '@/shared/theme';

import { BrandHeader } from '../components/brand-header';
import { BusinessScreen } from '../components/business-screen';
import { GuidedStartCard } from '../components/guided-start-card';
import { StartRoadmap } from '../components/start-roadmap';
import { useSimulatedBusinessName, useSimulatedScenario } from '../simulation/business-session';
import { MonitoredHomeScreen } from './monitored-home-screen';

export function HomeScreen() {
  const router = useRouter();
  const businessName = useSimulatedBusinessName();
  const scenario = useSimulatedScenario();

  if (scenario === 'monitoring') {
    return <MonitoredHomeScreen />;
  }

  return (
    <BusinessScreen>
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
      <StartRoadmap currentStep={businessName ? 2 : 1} />
    </BusinessScreen>
  );
}

const styles = StyleSheet.create({
  welcome: { gap: spacing[8] },
  title: { ...typography.heading24, color: palette.midnight[900] },
  description: { ...typography.body14, color: palette.neutral[500] },
});
