import { useState } from 'react';

import type { FormErrors } from '@/hooks/useFormValues';

import type { SignUpFormValues } from './useSignUpForm';

export const useSignUpError = () => {
  const [errorMessage, setErrorMessage] = useState<string | undefined>();

  const onInvalid = (errors: FormErrors<SignUpFormValues>) => {
    console.error('onInvalid', errors);
  };
  const onServerError = setErrorMessage;

  return {
    errorMessage,
    onInvalid,
    onServerError,
  };
};
