import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  FIELD_MAX_LENGTH,
  fieldMessages,
  useAccessSubmission,
  validateFields,
} from '@/features/auth';
import { isApiError } from '@/shared/api';
import {
  Button,
  FeedbackToast,
  LocationPicker,
  ScreenLayout,
  SectionHeader,
  TextField,
} from '@/shared/components';
import { palette, radius, spacing } from '@/shared/theme';

import { confirmLocation, updateBusiness, type Business } from '../api/business-api';
import { locationIssueMessage } from '../hooks/location-issue';
import { useDeviceLocation } from '../hooks/use-device-location';
import {
  loadCurrentBusiness,
  replaceCurrentBusiness,
  useCurrentBusiness,
} from '../session/current-business';

const STALE_DATA = {
  tone: 'warning' as const,
  title: 'Los datos cambiaron',
  description: 'Cargamos la versión más reciente. Revísala y vuelve a guardar.',
};

export function BusinessDataScreen() {
  const business = useCurrentBusiness();
  if (!business) return null;
  // La clave reinicia el formulario cuando llega una versión nueva del negocio.
  return <BusinessDataForm key={business.version} business={business} />;
}

function BusinessDataForm({ business }: { business: Business }) {
  const router = useRouter();
  const [name, setName] = useState(business.name);
  const [ruc, setRuc] = useState(business.ruc ?? '');
  const [category, setCategory] = useState(business.category);
  const [point, setPoint] = useState(business.point);
  const location = useDeviceLocation();

  const data = { name: name.trim(), category: category.trim(), ruc: ruc.trim() || null };
  const dataChanged =
    data.name !== business.name || data.category !== business.category || data.ruc !== business.ruc;
  const pointChanged = point !== business.point;

  const form = useAccessSubmission({
    fields: ['name', 'category', 'ruc'],
    validate: () =>
      validateFields(data, {
        name: { kind: 'required', message: 'Escribe el nombre del negocio.' },
        category: { kind: 'required', message: fieldMessages.category },
      }),
    submit: async () => {
      let saved = dataChanged ? await updateBusiness(business, data) : business;
      if (pointChanged && point) saved = await confirmLocation(saved, point);
      return saved;
    },
    onSuccess: (saved) => {
      replaceCurrentBusiness(saved);
      router.back();
    },
    describeError: (error) => {
      if (!isApiError(error) || error.code !== 'VERSION_CONFLICT') return null;
      void loadCurrentBusiness(business.id);
      return { type: 'feedback', feedback: STALE_DATA };
    },
  });

  return (
    <ScreenLayout
      inset="comfortable"
      actions={
        <>
          {form.feedback && <FeedbackToast {...form.feedback} onDismiss={form.dismissFeedback} />}
          <Button
            label={form.pending ? 'Guardando…' : 'Guardar cambios'}
            disabled={form.pending || (!dataChanged && !pointChanged)}
            onPress={form.submit}
          />
        </>
      }
    >
      <SectionHeader
        context="NEGOCIO · CUENTA"
        title="Datos de mi negocio"
        description="Actualiza tus datos y confirma la ubicación en el mapa."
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
          onChangeText={setRuc}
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
        issue={location.issue ? locationIssueMessage[location.issue] : null}
        onPointChange={setPoint}
        onLocateDevice={location.locate}
      />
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
});
