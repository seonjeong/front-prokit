import { RequestFetchError } from '@/services/core';

import { postAuthLogin } from '@/services/api/auth';
import { useAuthContext } from '@/providers/AuthProvider';

import { toAuthLoginRequest } from './toAuthLoginRequest';
import type { LoginFormValues } from './useLoginForm';

type Options = { onServerError: (message: string) => void };

export const useLoginAction = ({ onServerError }: Options) => {
  const { login } = useAuthContext();

  const onValid = async (values: LoginFormValues) => {
    try {
      const data = await postAuthLogin({
        data: toAuthLoginRequest(values),
      });
      if (!data) return;

      login({ accessToken: data.accessToken, refreshToken: data.refreshToken });
    } catch (error) {
      if (error instanceof RequestFetchError) {
        onServerError(error.data?.error?.message);
      }
    }
  };

  return { onValid };
};
