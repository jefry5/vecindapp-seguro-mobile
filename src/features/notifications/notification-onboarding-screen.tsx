import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';

import { useSession, useSignedInHome } from '@/features/auth';
import { AlertCard, Button, FeedbackBanner, ScreenLayout } from '@/shared/components';
import { palette, spacing, typography } from '@/shared/theme';

import { markOnboardingSeen } from './notifications-gate';
import { registerForPush, requestNotificationPermission } from './push-registration';

type Step = 'intro' | 'granted' | 'denied';

const copyByRole = {
  negocio: {
    eyebrow: 'PRIMER INGRESO · NEGOCIO',
    title: 'Recibe avisos de tu negocio',
    description:
      'Te avisaremos si se detecta un posible riesgo en tus cámaras, aunque no tengas la app abierta.',
    granted: 'Recibirás avisos de tu negocio y alertas de prioridad alta dentro de 500 m.',
  },
  autoridad: {
    eyebrow: 'PRIMER INGRESO · OPERADOR',
    title: 'Atiende incidencias a tiempo',
    description:
      'Recibe avisos de los negocios asignados y distingue qué detecciones revisar primero.',
    granted: 'Recibirás avisos según la prioridad de cada detección.',
  },
} as const;

export function NotificationOnboardingScreen() {
  const router = useRouter();
  const session = useSession();
  const home = useSignedInHome() ?? '/';
  const [step, setStep] = useState<Step>('intro');
  const [requesting, setRequesting] = useState(false);
  const copy = copyByRole[session.status === 'signed-in' ? session.account.role : 'negocio'];

  const goHome = () => router.replace(home);

  const activate = async () => {
    setRequesting(true);
    try {
      await markOnboardingSeen();
      const status = await requestNotificationPermission();
      if (status === 'granted') await registerForPush().catch(() => undefined);
      setStep(status === 'granted' ? 'granted' : 'denied');
    } finally {
      setRequesting(false);
    }
  };

  if (step === 'granted') {
    return (
      <ScreenLayout actions={<Button label="Ir a Inicio" onPress={goHome} />}>
        <Text accessibilityRole="header" style={styles.title}>
          Todo listo
        </Text>
        <FeedbackBanner
          tone="success"
          title="Notificaciones activadas"
          description={copy.granted}
        />
        <Text style={styles.body}>Puedes elegir sonidos y privacidad desde Notificaciones.</Text>
      </ScreenLayout>
    );
  }

  if (step === 'denied') {
    return (
      <ScreenLayout
        actions={
          <>
            <Button label="Abrir ajustes del celular" onPress={() => void Linking.openSettings()} />
            <Button label="Ir a Inicio" variant="secondary" onPress={goHome} />
          </>
        }
      >
        <Text accessibilityRole="header" style={styles.title}>
          Puedes continuar
        </Text>
        <FeedbackBanner
          tone="warning"
          title="Notificaciones desactivadas"
          description="No recibirás avisos en el celular. Revisa las alertas dentro de la app o actívalas en Ajustes."
        />
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout
      actions={
        <>
          <Text style={styles.caption}>
            Puedes continuar sin activar los avisos. Las alertas seguirán disponibles dentro de la
            app.
          </Text>
          <Button
            label={requesting ? 'Activando…' : 'Activar notificaciones'}
            disabled={requesting}
            onPress={activate}
          />
          <Button
            label="Ahora no"
            variant="secondary"
            disabled={requesting}
            onPress={async () => {
              await markOnboardingSeen();
              goHome();
            }}
          />
        </>
      }
    >
      <View style={styles.heading}>
        <Text style={styles.eyebrow}>{copy.eyebrow}</Text>
        <Text accessibilityRole="header" style={styles.title}>
          {copy.title}
        </Text>
        <Text style={styles.body}>{copy.description}</Text>
      </View>
      <AlertCard
        priority="high"
        severityLabel="URGENTE · PRIORIDAD ALTA"
        title="Alerta pendiente"
        description="Ejemplo de prioridad alta"
        status="Revisión pendiente"
      />
      <FeedbackBanner
        tone="info"
        title="Tu privacidad, primero"
        description="En la pantalla bloqueada ocultamos el tipo de evento y la ubicación. Puedes cambiarlo en Notificaciones."
      />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  heading: { gap: spacing[12] },
  eyebrow: { ...typography.caption12, color: palette.brand[600] },
  title: { ...typography.display32, color: palette.midnight[900] },
  body: { ...typography.signalBody16Relaxed, color: palette.neutral[700] },
  caption: { ...typography.body14, color: palette.neutral[700] },
});
