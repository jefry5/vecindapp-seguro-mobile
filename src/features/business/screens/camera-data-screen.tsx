import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button, FilterChip, ScreenLayout, SectionHeader, TextField } from '@/shared/components';
import { palette, radius, sizes, spacing, typography } from '@/shared/theme';

import { EQUIPMENT_TYPES, type EquipmentType } from '../api/camera-api';
import { equipmentLabels } from '../camera-labels';
import { cameraDraft, keepCameraDraft, useCameraDraft } from '../drafts/camera-draft';
import { useCurrentBusiness } from '../session/current-business';

// Límites de CameraCreateIn en el backend.
const NAME_MAX_LENGTH = 200;
const ZONE_MAX_LENGTH = 100;

const equipmentHints: Record<EquipmentType, string> = {
  ip: 'Cámara que se conecta directamente a internet o a tu red.',
  dvr: 'Grabador de cámaras analógicas: usarás su dirección y el canal de esta cámara.',
  nvr: 'Grabador de cámaras IP: usarás su dirección y el canal de esta cámara.',
};

export function CameraDataScreen() {
  const router = useRouter();
  const business = useCurrentBusiness();
  // Al volver desde «Conectar cámara» se conservan los datos ya escritos.
  const [initial] = useState(cameraDraft);
  const [name, setName] = useState(initial?.name ?? '');
  const [equipmentType, setEquipmentType] = useState<EquipmentType>(initial?.equipmentType ?? 'ip');
  const [zone, setZone] = useState(initial?.zone ?? '');
  // La conexión se guarda en otro paso: se lee del borrador para verla al volver.
  const connection = useCameraDraft()?.connection ?? null;
  const [errors, setErrors] = useState<{ name?: string; zone?: string }>({});

  const keepTyped = () =>
    keepCameraDraft({
      name: name.trim(),
      equipmentType,
      channel: null,
      zone: zone.trim(),
      connection,
    });

  // Configurar la conexión no exige completar antes el nombre ni la zona.
  const configureConnection = () => {
    keepTyped();
    router.push({ pathname: '/camaras/conexion', params: { volver: '1' } });
  };

  const next = () => {
    const missing = {
      name: name.trim() ? undefined : 'Escribe el nombre de la cámara.',
      zone: zone.trim() ? undefined : 'Escribe la zona que vigila.',
    };
    setErrors(missing);
    if (missing.name || missing.zone) return;
    keepTyped();
    router.push(connection ? '/camaras/dispositivo' : '/camaras/conexion');
  };

  return (
    <ScreenLayout actions={<Button label="Siguiente" onPress={next} />}>
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Datos de la cámara"
        description="Identifica la cámara que conectarás desde esta app."
        onBack={() => router.back()}
      />
      <View style={styles.form}>
        <TextField
          label="Nombre de la cámara"
          placeholder="Caja"
          hint="Cómo la reconocerás en tus alertas."
          density="compact"
          value={name}
          maxLength={NAME_MAX_LENGTH}
          onChangeText={setName}
          error={errors.name}
        />
        <View accessibilityRole="radiogroup" style={styles.equipmentType}>
          <Text style={styles.equipmentLabel}>Tipo de equipo</Text>
          <View style={styles.chips}>
            {EQUIPMENT_TYPES.map((type) => (
              <View key={type} style={styles.chip}>
                <FilterChip
                  label={equipmentLabels[type]}
                  selected={equipmentType === type}
                  onPress={() => setEquipmentType(type)}
                />
              </View>
            ))}
          </View>
          <Text style={styles.hint}>{equipmentHints[equipmentType]}</Text>
        </View>
        <View style={styles.connection}>
          <Text style={styles.equipmentLabel}>Conexión de cámara</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              connection
                ? `Conexión ${connection.host} puerto ${connection.port}. Editar`
                : 'Configurar conexión de la cámara'
            }
            onPress={configureConnection}
            style={styles.connectionButton}
          >
            <Text style={styles.connectionText}>
              {connection ? `${connection.host}:${connection.port}` : 'Configurar conexión'} ›
            </Text>
          </Pressable>
          <Text style={styles.hint}>
            {connection
              ? 'Toca para revisar o cambiar los datos de acceso.'
              : 'Dirección, puerto, ruta y usuario de la cámara.'}
          </Text>
        </View>
        <TextField
          label="Zona"
          placeholder="Mostrador"
          hint="El área que vigila; aparece en los avisos."
          density="compact"
          value={zone}
          maxLength={ZONE_MAX_LENGTH}
          onChangeText={setZone}
          error={errors.zone}
        />
        <TextField label="Negocio" value={business?.name ?? ''} density="compact" disabled />
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing[16],
    padding: spacing[16],
    borderRadius: radius.xxl,
    backgroundColor: palette.neutral[0],
  },
  equipmentType: { gap: spacing[8], padding: spacing[10] },
  equipmentLabel: { ...typography.signalLabel12Comfortable, color: palette.neutral[900] },
  chips: { flexDirection: 'row', gap: spacing[8] },
  chip: { flex: 1 },
  connection: { gap: spacing[6] },
  connectionButton: {
    justifyContent: 'center',
    minHeight: sizes.minTouchTarget,
    paddingHorizontal: spacing[16],
    borderWidth: 1,
    borderColor: palette.neutral[200],
    borderRadius: radius.md,
  },
  connectionText: { ...typography.signalBody15, color: palette.neutral[500] },
  hint: { ...typography.signalBody13Comfortable, color: palette.neutral[600] },
});
