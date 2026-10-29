import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, ContextPanel, ScreenLayout, SectionHeader, TextField } from '@/shared/components';
import { palette, radius, spacing } from '@/shared/theme';

import { cameraDraft, keepCameraDraft } from '../drafts/camera-draft';

// Límites de CameraConnection en el backend.
const HOST_MAX_LENGTH = 255;
const PATH_MAX_LENGTH = 255;
const USERNAME_MAX_LENGTH = 100;
const MAX_PORT = 65535;
const DEFAULT_RTSP_PORT = '554';

// Ejemplos de ruta RTSP de las marcas más comunes; en grabadores cambia el canal.
const pathHints = {
  ip: 'Hikvision: /Streaming/Channels/101 · Dahua: /cam/realmonitor?channel=1&subtype=0',
  dvr: 'Canal 2 en Hikvision: /Streaming/Channels/201 · Dahua: …channel=2&subtype=0',
  nvr: 'Canal 2 en Hikvision: /Streaming/Channels/201 · Dahua: …channel=2&subtype=0',
} as const;

export function CameraConnectionScreen() {
  const router = useRouter();
  // Abierta desde «Configurar conexión»: al guardar se vuelve a los datos de la cámara.
  const { volver } = useLocalSearchParams<{ volver?: string }>();
  const [draft] = useState(cameraDraft);
  const [host, setHost] = useState(draft?.connection?.host ?? '');
  const [port, setPort] = useState(String(draft?.connection?.port ?? DEFAULT_RTSP_PORT));
  const [path, setPath] = useState(draft?.connection?.path ?? '');
  const [username, setUsername] = useState(draft?.connection?.username ?? '');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ host?: string; port?: string }>({});

  if (!draft) return <Redirect href="/camaras/datos" />;

  const save = () => {
    const portNumber = Number(port);
    const found = {
      host: host.trim() ? undefined : 'Escribe la dirección IP o el dominio.',
      port:
        Number.isInteger(portNumber) && portNumber >= 1 && portNumber <= MAX_PORT
          ? undefined
          : 'Escribe un puerto entre 1 y 65535.',
    };
    setErrors(found);
    if (found.host || found.port) return;
    keepCameraDraft(
      {
        ...draft,
        connection: {
          host: host.trim(),
          port: portNumber,
          path: path.trim() || null,
          username: username.trim() || null,
        },
      },
      password || null,
    );
    const dataComplete = !!draft.name && !!draft.zone;
    if (volver === '1' || !dataComplete) router.back();
    else router.push('/camaras/dispositivo');
  };

  return (
    <ScreenLayout
      actions={
        <Button
          label={volver === '1' ? 'Guardar conexión' : 'Guardar y continuar'}
          onPress={save}
        />
      }
    >
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Conectar cámara"
        description="Introduce los datos de acceso de tu cámara."
        onBack={() => router.back()}
      />
      <View style={styles.form}>
        <TextField
          label="Dirección IP o dominio"
          placeholder="192.168.1.64"
          hint="La encuentras en tu router o en la app del fabricante de la cámara."
          density="compact"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
          value={host}
          maxLength={HOST_MAX_LENGTH}
          onChangeText={setHost}
          error={errors.host}
        />
        <TextField
          label="Puerto"
          placeholder={DEFAULT_RTSP_PORT}
          hint="Puerto RTSP de la cámara. Casi siempre es 554."
          density="compact"
          keyboardType="number-pad"
          value={port}
          maxLength={5}
          onChangeText={setPort}
          error={errors.port}
        />
        <TextField
          label="Ruta de video o canal"
          placeholder="/Streaming/Channels/101"
          hint={pathHints[draft.equipmentType]}
          density="compact"
          autoCapitalize="none"
          autoCorrect={false}
          value={path}
          maxLength={PATH_MAX_LENGTH}
          onChangeText={setPath}
        />
        <TextField
          label="Usuario"
          placeholder="vecindapp"
          hint="Mejor un usuario solo de visualización, no el administrador."
          density="compact"
          autoCapitalize="none"
          autoCorrect={false}
          value={username}
          maxLength={USERNAME_MAX_LENGTH}
          onChangeText={setUsername}
        />
        <TextField
          label="Contraseña"
          density="compact"
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          value={password}
          onChangeText={setPassword}
        />
      </View>
      <ContextPanel
        tone="light"
        eyebrow="TU ESPACIO SEGURO"
        title="Tu contraseña queda en este dispositivo"
        description="No la enviamos al servicio. Solo la usa esta app para leer el video de la cámara."
      />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing[16],
    padding: spacing[16],
    borderRadius: radius[24],
    backgroundColor: palette.neutral[0],
  },
});
