import { useRouter } from 'expo-router';

import {
  Button,
  ContextPanel,
  ScreenLayout,
  SectionHeader,
  StartRoadmap,
} from '@/shared/components';
import { useBusinessSummary, useCurrentBusiness } from '../session/current-business';
import { BUSINESS_START_TITLE, businessStartStep, businessStartSteps } from '../start-steps';

export function HelpScreen() {
  const router = useRouter();
  const currentStep = businessStartStep(!!useCurrentBusiness(), useBusinessSummary());

  return (
    <ScreenLayout
      inset="comfortable"
      actions={
        <Button
          label="Cómo conectar una cámara"
          onPress={() => router.push('/camaras/como-funciona', { withAnchor: true })}
        />
      }
    >
      <SectionHeader
        context="NEGOCIO · CUENTA"
        title="Ayuda y configuración"
        description="Sigue estos pasos para activar el monitoreo."
        onBack={() => router.back()}
      />
      <StartRoadmap
        title={BUSINESS_START_TITLE}
        steps={businessStartSteps}
        currentStep={currentStep}
      />
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="¿El equipo no aparece?"
        description="Comprueba que esté encendido, conectado a la red y vinculado al mismo negocio."
      />
    </ScreenLayout>
  );
}
