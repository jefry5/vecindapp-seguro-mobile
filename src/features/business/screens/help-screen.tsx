import { useRouter } from 'expo-router';

import { Button, SectionHeader } from '@/shared/components';

import { BusinessScreen } from '../components/business-screen';
import { ContextPanel } from '../components/context-panel';
import { StartRoadmap } from '../components/start-roadmap';

export function HelpScreen() {
  const router = useRouter();

  return (
    <BusinessScreen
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
      <StartRoadmap currentStep={2} />
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="¿El equipo no aparece?"
        description="Comprueba que esté encendido, conectado a la red y vinculado al mismo negocio."
      />
    </BusinessScreen>
  );
}
