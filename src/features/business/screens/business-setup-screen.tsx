import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AccessForm,
  FIELD_MAX_LENGTH,
  fieldMessages,
  reloadSessionAccount,
  useAccessSubmission,
  validateFields,
} from '@/features/auth';
import { isApiError, useIdempotencyKey } from '@/shared/api';
import { Button, LocationPicker, SectionHeader, TextField } from '@/shared/components';
import { palette, radius, spacing } from '@/shared/theme';

import {
  confirmLocation,
  createBusiness,
  fetchBusiness,
  type Business,
  type Point,
} from '../api/business-api';
import { locationIssueMessage } from '../hooks/location-issue';
import { useDeviceLocation } from '../hooks/use-device-location';

const LOCATION_REQUIRED = 'Confirma la ubicación del negocio.';

// Un reintento tras perder la respuesta puede encontrar la ubicación ya guardada.
async function saveLocation(business: Business, point: Point) {
  try {
    return await confirmLocation(business, point);
  } catch (error) {
    if (!isApiError(error) || error.code !== 'VERSION_CONFLICT') throw error;
    const current = await fetchBusiness(business.id);
    return current.point ? current : confirmLocation(current, point);
  }
}

export function BusinessSetupScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [ruc, setRuc] = useState('');
  const [category, setCategory] = useState('');
  const [locationMissing, setLocationMissing] = useState(false);
  const [point, setPoint] = useState<Point | null>(null);
  const location = useDeviceLocation();
  const idempotencyKeyFor = useIdempotencyKey();

  const data = { name: name.trim(), category: category.trim(), ruc: ruc.trim() || null };

  const form = useAccessSubmission({
    fields: ['name', 'category', 'ruc'],
    validate: () =>
      validateFields(data, {
        name: { kind: 'required', message: 'Escribe el nombre del negocio.' },
        category: { kind: 'required', message: fieldMessages.category },
      }),
    submit: async () => {
      const business = await createBusiness(data, idempotencyKeyFor(data));
      await saveLocation(business, point as Point);
      await reloadSessionAccount();
    },
    onSuccess: () => router.replace('/registro/negocio/listo'),
  });

  // El punto se confirma con el dispositivo; sin él no se envía el alta.
  const submit = async () => {
    setLocationMissing(!point);
    if (point) await form.submit();
  };

  const locationIssue = location.issue
    ? locationIssueMessage[location.issue]
    : locationMissing && !point
      ? LOCATION_REQUIRED
      : null;

  return (
    <AccessForm
      form={{ ...form, submit }}
      submitLabel="Registrar negocio"
      pendingLabel="Registrando negocio…"
      secondaryActions={
        <Button
          label="Configurar mi negocio después"
          variant="secondary"
          disabled={form.pending}
          onPress={() => router.replace('/inicio')}
        />
      }
    >
      <SectionHeader
        context="NEGOCIO · CONFIGURACIÓN"
        title="Registra tu negocio"
        description="Completa los datos y confirma el punto en el mapa."
        onBack={() => router.back()}
      />
      <View style={styles.form}>
        <TextField
          label="Nombre del negocio"
          placeholder="Nombre comercial"
          density="compact"
          value={name}
          maxLength={FIELD_MAX_LENGTH.name}
          onChangeText={(value) => {
            setName(value);
            form.clearFieldError('name');
          }}
          error={form.fieldErrors.name}
        />
        <TextField
          label="RUC (opcional)"
          placeholder="Número de RUC"
          density="compact"
          keyboardType="number-pad"
          value={ruc}
          maxLength={FIELD_MAX_LENGTH.ruc}
          onChangeText={(value) => {
            setRuc(value);
            form.clearFieldError('ruc');
          }}
          error={form.fieldErrors.ruc}
        />
        <TextField
          label="Categoría"
          placeholder="Bodega"
          density="compact"
          value={category}
          maxLength={FIELD_MAX_LENGTH.category}
          onChangeText={(value) => {
            setCategory(value);
            form.clearFieldError('category');
          }}
          error={form.fieldErrors.category}
        />
      </View>
      <LocationPicker
        point={point}
        locating={location.locating}
        issue={locationIssue}
        onPointChange={setPoint}
        onLocateDevice={location.locate}
      />
    </AccessForm>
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
