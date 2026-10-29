import { useRouter } from 'expo-router';

import {
  Button,
  ContextPanel,
  ScreenLayout,
  SectionHeader,
  StartRoadmap,
} from '@/shared/components';

import { REVIEW_STEPS_TITLE, reviewSteps } from '../review-steps';

export function ReviewGuideScreen() {
  const router = useRouter();

  return (
    <ScreenLayout
      inset="comfortable"
      actions={
        <>
          <Button
            label="Ir a incidencias"
            onPress={() => router.replace('/autoridad/incidencias')}
          />
          <Button
            label="Volver al inicio"
            variant="secondary"
            onPress={() => router.dismissTo('/autoridad/inicio')}
          />
        </>
      }
    >
      <SectionHeader
        context="AUTORIDAD · GUÍA"
        title="Antes de decidir, revisa el contexto"
        description="Tu evaluación ayuda a distinguir una posible incidencia de una falsa alarma."
        onBack={() => router.back()}
      />
      <StartRoadmap title={REVIEW_STEPS_TITLE} steps={reviewSteps} currentStep={1} />
      <ContextPanel
        tone="light"
        eyebrow="TU CRITERIO IMPORTA"
        title="La evidencia va primero"
        description="La detección puede equivocarse. Observa el clip y su contexto antes de confirmar o descartar."
      />
    </ScreenLayout>
  );
}
