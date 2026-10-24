import { isApiError, type ApiError } from '@/shared/api';
import type { FeedbackToastTone } from '@/shared/components';

export type FormFeedback = { tone: FeedbackToastTone; title: string; description: string };

// Los nombres de campo coinciden con los del contrato para leer `details` sin traducirlos.
export type AccessField =
  'name' | 'email' | 'phone' | 'password' | 'invitation_code' | 'category' | 'ruc';

export type FieldErrors = Partial<Record<AccessField, string>>;

export type AccessErrorView =
  | { type: 'fields'; fieldErrors: FieldErrors }
  | { type: 'feedback'; feedback: FormFeedback }
  | { type: 'offline' };

export const SERVICE_UNAVAILABLE: FormFeedback = {
  tone: 'error',
  title: 'No pudimos conectarnos al servicio',
  description: 'Espera unos minutos e inténtalo de nuevo.',
};

export const SESSION_EXPIRED: FormFeedback = {
  tone: 'warning',
  title: 'Tu sesión ha vencido',
  description: 'Inicia sesión de nuevo para continuar.',
};

export const RECOVERY_UNAVAILABLE: FormFeedback = {
  tone: 'warning',
  title: 'Recuperación aún no disponible',
  description: 'Pronto podrás recibir las instrucciones en tu correo.',
};

const TOO_MANY_ATTEMPTS: FormFeedback = {
  tone: 'warning',
  title: 'Demasiados intentos',
  description: 'Espera unos minutos antes de volver a intentarlo.',
};

const REQUEST_NOT_COMPLETED: FormFeedback = {
  tone: 'error',
  title: 'No pudimos completar la solicitud',
  description: 'Revisa tus datos e inténtalo de nuevo.',
};

const INVITATION_NO_LONGER_VALID: FormFeedback = {
  tone: 'warning',
  title: 'Tu invitación ya no es válida',
  description: 'Vuelve al paso anterior y valida un código vigente de tu institución.',
};

export const fieldMessages: Record<AccessField, string> = {
  name: 'Escribe tu nombre completo.',
  email: 'Escribe un correo válido.',
  phone: 'Escribe tu teléfono.',
  password: 'La contraseña debe tener al menos 8 caracteres.',
  invitation_code: 'Escribe el código de invitación.',
  category: 'Escribe la categoría del negocio.',
  ruc: 'Revisa el RUC.',
};

const feedbackByCode: Record<string, FormFeedback> = {
  INVALID_CREDENTIALS: {
    tone: 'error',
    title: 'Correo o contraseña incorrectos',
    description: 'Revisa ambos datos e intenta iniciar sesión otra vez.',
  },
  ACCOUNT_NOT_ACTIVE: {
    tone: 'error',
    title: 'Tu cuenta no está habilitada',
    description: 'Comunícate con el equipo de VecindApp Seguro para revisarla.',
  },
  IDEMPOTENCY_CONFLICT: {
    tone: 'error',
    title: 'No pudimos completar el registro',
    description: 'Revisa tus datos e inténtalo de nuevo.',
  },
  // En el paso de datos ya no hay campo de código: se pide volver a validarlo.
  INVALID_INVITATION: INVITATION_NO_LONGER_VALID,
  EXPIRED_INVITATION: INVITATION_NO_LONGER_VALID,
  INVITATION_EXHAUSTED: INVITATION_NO_LONGER_VALID,
};

const fieldErrorByCode: Record<string, { field: AccessField; message: string }> = {
  EMAIL_EXISTS: { field: 'email', message: 'Este correo ya tiene una cuenta. Inicia sesión.' },
  EMAIL_NOT_ALLOWED: { field: 'email', message: 'Usa el correo autorizado por tu institución.' },
  INVALID_INVITATION: {
    field: 'invitation_code',
    message: 'Código no válido. Comprueba el código o solicita otro a tu institución.',
  },
  EXPIRED_INVITATION: {
    field: 'invitation_code',
    message: 'Invitación vencida. Pide un código nuevo a tu institución.',
  },
  INVITATION_EXHAUSTED: {
    field: 'invitation_code',
    message: 'Esta invitación ya no tiene usos disponibles. Pide un código nuevo a tu institución.',
  },
};

const TOO_LONG_MESSAGE = 'Es demasiado largo. Acórtalo e inténtalo de nuevo.';

function validationFieldErrors(error: ApiError, formFields: readonly AccessField[]): FieldErrors {
  const fieldErrors: FieldErrors = {};
  for (const field of formFields) {
    const issue = error.issueFor(field);
    if (issue)
      fieldErrors[field] = issue.code.includes('TOO_LONG')
        ? TOO_LONG_MESSAGE
        : fieldMessages[field];
  }
  return fieldErrors;
}

export function describeAccessError(
  error: unknown,
  formFields: readonly AccessField[],
): AccessErrorView {
  if (!isApiError(error)) return { type: 'feedback', feedback: SERVICE_UNAVAILABLE };
  if (error.kind === 'offline') return { type: 'offline' };

  const fieldError = error.code ? fieldErrorByCode[error.code] : undefined;
  if (fieldError && formFields.includes(fieldError.field)) {
    return { type: 'fields', fieldErrors: { [fieldError.field]: fieldError.message } };
  }

  const knownFeedback = error.code ? feedbackByCode[error.code] : undefined;
  if (knownFeedback) return { type: 'feedback', feedback: knownFeedback };

  const fieldErrors = validationFieldErrors(error, formFields);
  if (Object.keys(fieldErrors).length > 0) return { type: 'fields', fieldErrors };

  if (error.status === 429) return { type: 'feedback', feedback: TOO_MANY_ATTEMPTS };
  const rejectedByServer = error.kind === 'http' && (error.status ?? 0) < 500;
  return {
    type: 'feedback',
    feedback: rejectedByServer ? REQUEST_NOT_COMPLETED : SERVICE_UNAVAILABLE,
  };
}
