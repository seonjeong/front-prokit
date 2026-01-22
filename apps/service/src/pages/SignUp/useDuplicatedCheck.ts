import { useState } from 'react';
import type { MouseEvent } from 'react';

import { RequestFetchError } from '@/services/core';

type Options = {
  type: 'email' | 'nickname';
  value?: string;
  api: ({ query }: { query: { [key: string]: string } }) => Promise<{
    success: boolean;
    available: boolean;
    message: string;
  } | void>;
  onServerError: (message: string) => void;
};

export const useDuplicatedCheck = (options: Options) => {
  const { type, value, api, onServerError } = options;

  const [duplicated, setDuplicated] = useState(false);
  const [duplicatedError, setDuplicatedError] = useState('');
  const checkDuplicated = async (e: MouseEvent) => {
    e.preventDefault();
    if (!value) return;

    try {
      const data = await api({
        query: { [type]: value },
      });

      if (data?.available) {
        setDuplicated(true);
      } else {
        if (data?.message) setDuplicatedError(data?.message);
      }
    } catch (error) {
      if (error instanceof RequestFetchError) {
        onServerError(error.data?.error?.message);
      }
    }
  };
  return {
    duplicated,
    duplicatedError,
    checkDuplicated,
  };
};
