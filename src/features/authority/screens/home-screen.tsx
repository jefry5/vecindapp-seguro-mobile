import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { BrandHeader, GuidedStartCard, ScreenLayout, StartRoadmap } from '@/shared/components';
import { palette, spacing, typography } from '@/shared/theme';

import { REVIEW_STEPS_TITLE, reviewSteps } from '../review-steps';

export function AuthorityHomeScreen() {
  const router = useRouter();

  return (
    <ScreenLayout>
      <BrandHeader subtitle="Autoridad · revisión de incidencias" />
      <View style={styles.welcome}>
        <Text accessibilityRole="header" style={styles.title}>
          Tu labor importa
        </Text>
        <Text style={styles.description}>Revisa la evidencia antes de decidir.</Text>
      </View>
      <GuidedStartCard
        eyebrow="BIENVENIDO, OPERADOR"
        title="Cada revisión puede marcar la diferencia"
        description="Conoce cómo revisar una incidencia antes de registrar una decisión."
        actionLabel="Ver cómo revisar"
        onAction={() => router.push('/autoridad/guia')}
      />
      <StartRoadmap title={REVIEW_STEPS_TITLE} steps={reviewSteps} currentStep={1} />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  welcome: { gap: spacing[8] },
  title: { ...typography.heading24, color: palette.midnight[900] },
  description: { ...typography.body14, color: palette.neutral[500] },
});
