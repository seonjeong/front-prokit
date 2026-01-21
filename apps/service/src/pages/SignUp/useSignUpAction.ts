import { useNavigate } from 'react-router-dom';

import { RequestFetchError } from '@/services/core';
import { postSignUp } from '@/services/api/signUp';

import { toSignUpRequest } from './toSignUpRequest';

import type { SignUpFormValues } from './useSignUpForm';

type Options = { onServerError: (message: string) => void };

export const useSignUpAction = ({ onServerError }: Options) => {
  const navigate = useNavigate();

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

  return { onValid };
};
