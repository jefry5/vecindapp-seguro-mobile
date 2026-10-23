import { palette } from '@/shared/theme';

import { Button } from './button';
import { LockIcon } from './icons';
import { ResultState } from './result-state';
import { ScreenLayout } from './screen-layout';
import { SectionHeader } from './section-header';

type SignOutConfirmationProps = {
  context: string;
  onKeepSession: () => void;
  onSignOut: () => void;
};

const ICON_SIZE = 40;
const ICON_STROKE = 1.8;

export function SignOutConfirmation({
  context,
  onKeepSession,
  onSignOut,
}: SignOutConfirmationProps) {
  return (
    <ScreenLayout
      inset="comfortable"
      actions={
        <>
          <Button label="Mantener mi sesión" onPress={onKeepSession} />
          <Button label="Cerrar sesión" variant="secondary" onPress={onSignOut} />
        </>
      }
    >
      <SectionHeader
        context={context}
        title="Cerrar sesión"
        description="Podrás volver a ingresar con tu cuenta."
        onBack={onKeepSession}
      />
      <ResultState
        tone="neutral"
        title="¿Quieres cerrar sesión?"
        description="Tu cuenta y tus registros se mantienen guardados."
        icon={
          <LockIcon
            color={palette.neutral[700]}
            accentColor={palette.brand[600]}
            size={ICON_SIZE}
            strokeWidth={ICON_STROKE}
          />
        }
      />
    </ScreenLayout>
  );
}
