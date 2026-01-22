import { useState } from 'react';

import type { FormErrors } from '@/hooks/useFormValues';

import type { SignUpFormValues } from './useSignUpForm';

type Options = {
  fieldOrder: (keyof SignUpFormValues)[];
  setFocus: (fieldKey: keyof SignUpFormValues) => void;
};

export const useSignUpError = (options: Options) => {
  const { fieldOrder, setFocus } = options;

  const [errorMessage, setErrorMessage] = useState<string | undefined>();

  const onInvalid = (errors: FormErrors<SignUpFormValues>) => {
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
