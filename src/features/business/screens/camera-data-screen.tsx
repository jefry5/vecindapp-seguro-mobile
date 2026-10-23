import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button, FilterChip, SectionHeader, TextField } from '@/shared/components';
import { palette, radius, spacing, typography } from '@/shared/theme';

import { BusinessScreen } from '../components/business-screen';
import { useSimulatedBusinessName } from '../simulation/business-session';

const equipmentTypes = ['IP', 'DVR', 'NVR'] as const;
type EquipmentType = (typeof equipmentTypes)[number];

export function CameraDataScreen() {
  const router = useRouter();
  const businessName = useSimulatedBusinessName();
  const [equipmentType, setEquipmentType] = useState<EquipmentType>('IP');

  return (
    <BusinessScreen
      actions={<Button label="Siguiente" onPress={() => router.push('/camaras/dispositivo')} />}
    >
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Datos de la cámara"
        description="Describe la cámara para reconocer los eventos que genere."
        onBack={() => router.back()}
      />
      <View style={styles.form}>
        <TextField label="Nombre de la cámara" placeholder="Entrada principal" density="compact" />
        <View accessibilityRole="radiogroup" style={styles.equipmentType}>
          <Text style={styles.equipmentLabel}>Tipo de equipo</Text>
          <View style={styles.chips}>
            {equipmentTypes.map((type) => (
              <View key={type} style={styles.chip}>
                <FilterChip
                  label={type}
                  selected={equipmentType === type}
                  onPress={() => setEquipmentType(type)}
                />
              </View>
            ))}
          </View>
        </View>
        <TextField label="Canal o identificador" placeholder="Canal 1" density="compact" />
        <TextField label="Zona" placeholder="Entrada" density="compact" />
        <TextField label="Negocio" placeholder={businessName ?? undefined} density="compact" />
      </View>
    </BusinessScreen>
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
