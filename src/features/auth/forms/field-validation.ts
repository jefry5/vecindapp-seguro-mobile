import type { AccessField, FieldErrors } from './access-errors';

export type FieldRule = {
  kind: 'required' | 'nonEmpty' | 'email' | 'newPassword';
  message: string;
};

// Misma forma de correo y longitud mínima que valida el backend.
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
export const PASSWORD_MIN_LENGTH = 8;

// Longitudes máximas de los esquemas del backend (schemas/common.py y schemas/access.py).
export const FIELD_MAX_LENGTH: Record<AccessField, number> = {
  name: 200,
  email: 320,
  phone: 32,
  password: 256,
  invitation_code: 100,
  category: 100,
  ruc: 20,
};

function satisfies(rule: FieldRule, value: string) {
  switch (rule.kind) {
    case 'required':
      return value.trim().length > 0;
    case 'nonEmpty':
      return value.length > 0;
    case 'email':
      return EMAIL_PATTERN.test(value.trim());
    case 'newPassword':
      return value.length >= PASSWORD_MIN_LENGTH;
  }
}

export function validateFields(
  values: Partial<Record<AccessField, string | null>>,
  rules: Partial<Record<AccessField, FieldRule>>,
): FieldErrors {
  const errors: FieldErrors = {};
  for (const [field, rule] of Object.entries(rules) as [AccessField, FieldRule][]) {
    if (!satisfies(rule, values[field] ?? '')) errors[field] = rule.message;
  }
  return errors;
}
