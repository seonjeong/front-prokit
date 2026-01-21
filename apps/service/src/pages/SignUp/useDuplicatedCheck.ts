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

  const [duplicatedCheck, setDuplicatedCheck] = useState(false);
  const [duplicatedCheckError, setDuplicatedCheckError] = useState('');
  const handleDuplicatedCheck = async (e: MouseEvent) => {
    e.preventDefault();
    if (!value) return;

    try {
      const data = await api({
        query: { [type]: value },
      });

      if (data?.available) {
        setDuplicatedCheck(true);
      } else {
        if (data?.message) setDuplicatedCheckError(data?.message);
      }
    } catch (error) {
      if (error instanceof RequestFetchError) {
        onServerError(error.data?.error?.message);
      }
    }
  };
  return {
    duplicatedCheck,
    duplicatedCheckError,
    handleDuplicatedCheck,
  };
};
