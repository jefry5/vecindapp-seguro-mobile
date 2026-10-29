import { useRef, useState } from 'react';

import {
  describeAccessError,
  type AccessErrorView,
  type AccessField,
  type FieldErrors,
  type FormFeedback,
} from './access-errors';

type AccessSubmissionOptions<Result> = {
  fields: readonly AccessField[];
  validate?: () => FieldErrors;
  submit: () => Promise<Result>;
  onSuccess: (result: Result) => void | Promise<void>;
  describeError?: (error: unknown) => AccessErrorView | null;
};

export function useAccessSubmission<Result>({
  fields,
  validate,
  submit,
  onSuccess,
  describeError,
}: AccessSubmissionOptions<Result>) {
  const inFlight = useRef(false);
  const [pending, setPending] = useState(false);
  const [offline, setOffline] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const run = async () => {
    if (inFlight.current) return;

    const localErrors = validate?.() ?? {};
    setFieldErrors(localErrors);
    setFeedback(null);
    if (Object.keys(localErrors).length > 0) return;

    inFlight.current = true;
    setPending(true);
    try {
      const result = await submit();
      setOffline(false);
      await onSuccess(result);
    } catch (error) {
      showError(error);
    } finally {
      inFlight.current = false;
      setPending(false);
    }
  };

  const showError = (error: unknown) => {
    const view = describeError?.(error) ?? describeAccessError(error, fields);
    setOffline(view.type === 'offline');
    if (view.type === 'fields') setFieldErrors(view.fieldErrors);
    if (view.type === 'feedback') setFeedback(view.feedback);
  };

  const clearFieldError = (field: AccessField) =>
    setFieldErrors(({ [field]: _cleared, ...rest }) => rest);

  return {
    pending,
    offline,
    feedback,
    fieldErrors,
    submit: run,
    showFeedback: setFeedback,
    dismissFeedback: () => setFeedback(null),
    clearFieldError,
  };
}

export type AccessSubmission = ReturnType<typeof useAccessSubmission>;
