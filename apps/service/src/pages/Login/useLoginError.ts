import { useState } from 'react';

import type { FormErrors } from '@/hooks/useFormValues';

import type { LoginFormValues } from './useLoginForm';

type Options = {
  fieldOrder: (keyof LoginFormValues)[];
  setFocus: (fieldKey: keyof LoginFormValues) => void;
};

export const useLoginError = (options: Options) => {
  const { fieldOrder, setFocus } = options;

  const [errorMessage, setErrorMessage] = useState<string | undefined>();

  const onInvalid = (errors: FormErrors<LoginFormValues>) => {
    const firstField = fieldOrder.find((fieldKey) => errors[fieldKey] !== null);
    if (!firstField) return;

    setFocus(firstField);
  };
  const onServerError = setErrorMessage;

  return {
    errorMessage,
    onInvalid,
    onServerError,
  };
};
