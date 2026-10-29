import { useLocalSearchParams, useRouter } from 'expo-router';

import { Button, ResultState, ScreenLayout, SectionHeader } from '@/shared/components';
import { palette } from '@/shared/theme';

import { ClockIcon } from '../components/icons';
import { useCurrentBusiness } from '../session/current-business';

const ICON_SIZE = 24;
const ICON_STROKE = 2;

export function CameraRegisteredScreen() {
  const router = useRouter();
  const business = useCurrentBusiness();
  const { camaraId } = useLocalSearchParams<{ camaraId: string }>();

  return (
    <ScreenLayout
      actions={
        <Button
          label="Ver detalle"
          onPress={() =>
            router.push({
              pathname: '/camaras/[camaraId]',
              params: { camaraId },
            })
          }
        />
      }
    >
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Registro de cámara"
        description={`${business?.name ?? ''} · tu espacio seguro`}
        onBack={() => router.back()}
      />
      <ResultState
        tone="pending"
        title="Cámara registrada"
        description="Esperando confirmación. Mantén este celular en la misma red que la cámara para que el servicio reciba su video."
        icon={
          <ClockIcon
            color={palette.brand[600]}
            accentColor={palette.signal[700]}
            size={ICON_SIZE}
            strokeWidth={ICON_STROKE}
          />
        }
      />
    </ScreenLayout>
  );
}
