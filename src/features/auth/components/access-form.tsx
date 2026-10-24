import type { ReactNode } from 'react';

import { Button, ConnectionGate, FeedbackToast, LoadingIndicator } from '@/shared/components';

import type { AccessSubmission } from '../forms/use-access-submission';
import { AuthLayout } from './auth-layout';

type AccessFormProps = {
  form: AccessSubmission;
  submitLabel: string;
  pendingLabel: string;
  showPendingIndicator?: boolean;
  secondaryActions?: ReactNode;
  children: ReactNode;
};

// Estados comunes de Figma para los formularios de acceso: sin conexión, aviso y envío en curso.
export function AccessForm({
  form,
  submitLabel,
  pendingLabel,
  showPendingIndicator = false,
  secondaryActions,
  children,
}: AccessFormProps) {
  if (form.offline) {
    return (
      <ConnectionGate
        presentation="fullscreen"
        state={form.pending ? 'checking' : 'offline'}
        onRetry={form.submit}
      />
    );
  }

  return (
    <AuthLayout
      actions={
        <>
          {form.feedback && <FeedbackToast {...form.feedback} onDismiss={form.dismissFeedback} />}
          {showPendingIndicator && form.pending && (
            <LoadingIndicator accessibilityLabel={pendingLabel} />
          )}
          <Button
            label={form.pending ? pendingLabel : submitLabel}
            disabled={form.pending}
            onPress={form.submit}
          />
          {secondaryActions}
        </>
      }
    >
      {children}
    </AuthLayout>
  );
}
