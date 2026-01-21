import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import type { FormErrors } from '@/hooks/useFormValues';

import { RequestFetchError } from '@/services/core';
import { postSignUp } from '@/services/api/signUp';

import { toSignUpRequest } from './toSignUpRequest';

import { useSignUpForm } from './useSignUpForm';
import type { SignUpFormValues } from './useSignUpForm';

export const useSignUp = () => {
  const navigate = useNavigate();

  const { errors, handleSubmit, register } = useSignUpForm();

  const [errorMessage, setErrorMessage] = useState<string | undefined>();

  const onValid = async (values: SignUpFormValues) => {
    try {
      await postSignUp({
        data: toSignUpRequest(values),
      });

      navigate('/login');
    } catch (e) {
      if (e instanceof RequestFetchError) {
        setErrorMessage(e.data?.error?.message);
      }
    }
  };
  const onInvalid = (errors: FormErrors<SignUpFormValues>) => {
    console.error('onInvalid', errors);
  };

  return {
    errors,
    register,
    errorMessage,
    handleSubmit,
    onValid,
    onInvalid,
  };
};
