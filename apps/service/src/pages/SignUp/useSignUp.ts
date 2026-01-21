import { useNavigate } from 'react-router-dom';

import { RequestFetchError } from '@/services/core';
import { postSignUp } from '@/services/api/signUp';

import { toSignUpRequest } from './toSignUpRequest';

import { useSignUpForm } from './useSignUpForm';
import type { SignUpFormValues } from './useSignUpForm';
import { useSignUpError } from './useSignUpError';

export const useSignUp = () => {
  const navigate = useNavigate();

  const { errors, handleSubmit, register } = useSignUpForm();
  const { errorMessage, onInvalid, onServerError } = useSignUpError();

  const onValid = async (values: SignUpFormValues) => {
    try {
      await postSignUp({
        data: toSignUpRequest(values),
      });

      navigate('/login');
    } catch (e) {
      if (e instanceof RequestFetchError) {
        onServerError(e.data?.error?.message);
      }
    }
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
