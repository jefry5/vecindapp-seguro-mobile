import { useState } from 'react';

import { TextField } from '@/shared/components';

import type { AccountData } from '../api/access-api';
import { fieldMessages, type AccessField, type FieldErrors } from '../forms/access-errors';
import { FIELD_MAX_LENGTH, validateFields, type FieldRule } from '../forms/field-validation';
import type { AccessSubmission } from '../forms/use-access-submission';

export const ACCOUNT_FIELDS = [
  'name',
  'email',
  'phone',
  'password',
] as const satisfies readonly AccessField[];

type AccountField = (typeof ACCOUNT_FIELDS)[number];

const EMPTY_ACCOUNT: AccountData = { name: '', email: '', phone: '', password: '' };

export function useAccountValues() {
  const [values, setValues] = useState(EMPTY_ACCOUNT);
  const setValue = (field: AccountField, value: string) =>
    setValues((current) => ({ ...current, [field]: value }));
  const trimmed: AccountData = {
    name: values.name.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    password: values.password,
  };
  return { values, setValue, trimmed };
}

export function validateAccount(values: AccountData, nameMessage: string): FieldErrors {
  const rules: Record<AccountField, FieldRule> = {
    name: { kind: 'required', message: nameMessage },
    email: { kind: 'email', message: fieldMessages.email },
    phone: { kind: 'required', message: fieldMessages.phone },
    password: { kind: 'newPassword', message: fieldMessages.password },
  };
  return validateFields(values, rules);
}

type AccountFieldsProps = {
  account: ReturnType<typeof useAccountValues>;
  form: AccessSubmission;
  emailLabel: string;
  emailPlaceholder: string;
};

export function AccountFields({ account, form, emailLabel, emailPlaceholder }: AccountFieldsProps) {
  const { values } = account;
  const errors = form.fieldErrors;
  const onChange = (field: AccountField, value: string) => {
    account.setValue(field, value);
    form.clearFieldError(field);
  };

  return (
    <>
      <TextField
        label="Nombre completo"
        placeholder="Tu nombre"
        autoComplete="name"
        value={values.name}
        maxLength={FIELD_MAX_LENGTH.name}
        onChangeText={(value) => onChange('name', value)}
        error={errors.name}
      />
      <TextField
        label={emailLabel}
        placeholder={emailPlaceholder}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        value={values.email}
        maxLength={FIELD_MAX_LENGTH.email}
        onChangeText={(value) => onChange('email', value)}
        error={errors.email}
      />
      <TextField
        label="Teléfono"
        placeholder="+51 987 654 321"
        autoComplete="tel"
        keyboardType="phone-pad"
        value={values.phone}
        maxLength={FIELD_MAX_LENGTH.phone}
        onChangeText={(value) => onChange('phone', value)}
        error={errors.phone}
      />
      <TextField
        label="Contraseña"
        placeholder="Mínimo 8 caracteres"
        autoComplete="new-password"
        secureTextEntry
        value={values.password}
        maxLength={FIELD_MAX_LENGTH.password}
        onChangeText={(value) => onChange('password', value)}
        error={errors.password}
      />
    </>
  );
}
