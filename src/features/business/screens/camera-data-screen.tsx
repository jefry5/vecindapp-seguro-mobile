import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button, FilterChip, ScreenLayout, SectionHeader, TextField } from '@/shared/components';
import { palette, radius, sizes, spacing, typography } from '@/shared/theme';

import { EQUIPMENT_TYPES, type EquipmentType } from '../api/camera-api';
import { equipmentLabels } from '../camera-labels';
import { cameraDraft, keepCameraDraft } from '../drafts/camera-draft';
import { useCurrentBusiness } from '../session/current-business';

// Límites de CameraCreateIn en el backend.
const NAME_MAX_LENGTH = 200;
const ZONE_MAX_LENGTH = 100;

export function CameraDataScreen() {
  const router = useRouter();
  const business = useCurrentBusiness();
  // Al volver desde «Conectar cámara» se conservan los datos ya escritos.
  const [initial] = useState(cameraDraft);
  const [name, setName] = useState(initial?.name ?? '');
  const [equipmentType, setEquipmentType] = useState<EquipmentType>(initial?.equipmentType ?? 'ip');
  const [zone, setZone] = useState(initial?.zone ?? '');
  const connection = initial?.connection ?? null;
  const [errors, setErrors] = useState<{ name?: string; zone?: string }>({});

  const next = () => {
    const missing = {
      name: name.trim() ? undefined : 'Escribe el nombre de la cámara.',
      zone: zone.trim() ? undefined : 'Escribe la zona que vigila.',
    };
    setErrors(missing);
    if (missing.name || missing.zone) return;
    keepCameraDraft({
      name: name.trim(),
      equipmentType,
      channel: null,
      zone: zone.trim(),
      connection,
    });
    router.push('/camaras/conexion');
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
          placeholder="Entrada principal"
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
        </View>
        <View style={styles.connection}>
          <Text style={styles.equipmentLabel}>Conexión de cámara</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Configurar conexión de la cámara"
            onPress={next}
            style={styles.connectionButton}
          >
            <Text style={styles.connectionText}>
              {connection ? `${connection.host}:${connection.port}` : 'Configurar conexión'} ›
            </Text>
          </Pressable>
        </View>
        <TextField
          label="Zona"
          placeholder="Entrada"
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
    borderRadius: radius[24],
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
    borderRadius: radius[12],
  },
  connectionText: { ...typography.signalBody15, color: palette.neutral[500] },
});
