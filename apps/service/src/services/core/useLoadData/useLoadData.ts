import { useState, useEffect, useCallback } from 'react';

import type { Props, UseResult } from './useLoadData.types';

const useLoadData = <T = unknown>(
  { queryKey, queryFn, enabled }: Props,
  // options?: Options | undefined,
): UseResult<T> => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async (): Promise<T | void> => {
    setIsLoading(true);
    setError(null);
    try {
      const data = (await queryFn()) as T;
      setData(data);
      return data;
    } catch (error) {
      setError(error as Error);
    } finally {
      setIsLoading(false);
    }
  }, [queryFn]);

  const refetch = useCallback(async (): Promise<T | void> => {
    return await fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (!enabled) return;
    refetch();
  }, [refetch, enabled, queryKey]);

  return { data, error, isLoading, refetch };
};

export default useLoadData;
