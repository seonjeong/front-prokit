import { RequestFetchError } from '@/services/core';

import { postAuthLogin } from '@/services/api/auth';

import type { LoginFormValues } from './useLoginForm';

type Options = { onServerError: (message: string) => void };

export const useLoginAction = ({ onServerError }: Options) => {
  const onValid = async (values: LoginFormValues) => {
    try {
      await postAuthLogin({
        data: {
          email: values.id,
          password: values.pw,
        },
      });
    } catch (error) {
      if (error instanceof RequestFetchError) {
        onServerError(error.data?.error?.message);
      }
    }
  };

  return { onValid };
};
