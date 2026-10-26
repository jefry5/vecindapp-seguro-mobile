import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button, FilterChip, ScreenLayout, SectionHeader, TextField } from '@/shared/components';
import { palette, radius, spacing, typography } from '@/shared/theme';

import { EQUIPMENT_TYPES, type EquipmentType } from '../api/camera-api';
import { equipmentLabels } from '../camera-labels';
import { keepCameraDraft } from '../drafts/camera-draft';
import { useCurrentBusiness } from '../session/current-business';

// Límites de CameraCreateIn en el backend.
const NAME_MAX_LENGTH = 200;
const CHANNEL_MAX_LENGTH = 50;
const ZONE_MAX_LENGTH = 100;

export function CameraDataScreen() {
  const router = useRouter();
  const business = useCurrentBusiness();
  const [name, setName] = useState('');
  const [equipmentType, setEquipmentType] = useState<EquipmentType>('ip');
  const [channel, setChannel] = useState('');
  const [zone, setZone] = useState('');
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
      channel: channel.trim() || null,
      zone: zone.trim(),
    });
    router.push('/camaras/dispositivo');
  };

  return (
    <ScreenLayout actions={<Button label="Siguiente" onPress={next} />}>
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Datos de la cámara"
        description="Describe la cámara para reconocer los eventos que genere."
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
        <TextField
          label="Canal o identificador"
          placeholder="Canal 1"
          density="compact"
          value={channel}
          maxLength={CHANNEL_MAX_LENGTH}
          onChangeText={setChannel}
        />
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
});
