import { useRouter } from 'expo-router';

import { useApiQuery } from '@/shared/api';
import {
  Button,
  CameraIcon,
  ResultState,
  ScreenLayout,
  SectionHeader,
  TextLink,
} from '@/shared/components';
import { palette } from '@/shared/theme';

import { fetchCameras } from '../api/camera-api';
import { QueryFeedback } from '../components/query-feedback';
import { useCamerasVersion } from '../session/cameras-version';
import { useCurrentBusiness } from '../session/current-business';
import { CameraListScreen } from './camera-list-screen';

const ICON_SIZE = 24;
const ICON_STROKE = 1.65;

export function CamerasScreen() {
  const router = useRouter();
  const business = useCurrentBusiness();
  const version = useCamerasVersion();
  const cameras = useApiQuery(
    () => fetchCameras(business?.id ?? ''),
    business ? `${business.id}@${version}` : null,
  );

  if (cameras.data && cameras.data.length > 0) {
    return <CameraListScreen cameras={cameras.data} />;
  }

  return (
    <ScreenLayout
      actions={
        <Button label="Registrar cámara" onPress={() => router.push('/camaras/como-funciona')} />
      }
    >
      <SectionHeader
        context="NEGOCIO · CÁMARAS"
        title="Mis cámaras"
        description={`${business?.name ?? ''} · tu espacio seguro`}
      />
      {cameras.data ? (
        <>
          <ResultState
            tone="neutral"
            title="Aún no tienes cámaras registradas"
            description="Registra tu cámara para recibir alertas y mantener tu negocio más seguro."
            icon={
              <CameraIcon
                color={palette.neutral[700]}
                accentColor={palette.neutral[500]}
                size={ICON_SIZE}
                strokeWidth={ICON_STROKE}
              />
            }
          />
          <TextLink
            label="Ver guía de instalación"
            weight="compactComfortable"
            onPress={() => router.push('/camaras/como-funciona')}
          />
        </>
      ) : (
        <QueryFeedback loading={cameras.loading} error={cameras.error} onRetry={cameras.reload} />
      )}
    </ScreenLayout>
  );
}
