import { RequestFetchError } from '@/services/core';

import type { LoginFormValues } from './useLoginForm';

type Options = { onServerError: (message: string) => void };

export const useLoginAction = ({ onServerError }: Options) => {
  const onValid = async (values: LoginFormValues) => {
    try {
      console.log(values);
    } catch (error) {
      if (error instanceof RequestFetchError) {
        onServerError(error.data?.error?.message);
      }
    }
  };

  return { onValid };
};
