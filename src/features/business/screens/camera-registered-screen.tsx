import { useRouter } from 'expo-router';

import { Button, ResultState, SectionHeader } from '@/shared/components';
import { palette } from '@/shared/theme';

import { BusinessScreen } from '../components/business-screen';
import { ClockIcon } from '../components/icons';
import { useSimulatedBusinessName } from '../simulation/business-session';
import { SIMULATED_REGISTERED_CAMERA_ID } from '../simulation/monitoring-data';

const ICON_SIZE = 24;
const ICON_STROKE = 2;

export function CameraRegisteredScreen() {
  const router = useRouter();
  const businessName = useSimulatedBusinessName();

  return (
    <BusinessScreen
      actions={
        <Button
          label="Ver detalle"
          onPress={() =>
            router.push({
              pathname: '/camaras/[camaraId]',
              params: { camaraId: SIMULATED_REGISTERED_CAMERA_ID },
            })
          }
        />
      }
    >
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Registro de cámara"
        description={`${businessName} · tu espacio seguro`}
        onBack={() => router.back()}
      />
      <ResultState
        tone="pending"
        title="Cámara registrada"
        description="Vinculación pendiente. El dispositivo local debe confirmar la conexión para iniciar el monitoreo."
        icon={
          <ClockIcon
            color={palette.brand[600]}
            accentColor={palette.signal[700]}
            size={ICON_SIZE}
            strokeWidth={ICON_STROKE}
          />
        }
      />
    </BusinessScreen>
  );
}
