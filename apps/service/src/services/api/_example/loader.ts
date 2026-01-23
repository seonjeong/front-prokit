import { useLoadData } from '@/services/core';
import type { UseResult } from '@/services/core';

import type * as ApiTypes from '@/services/models/_example';

import { endpoint } from './endpoint';
import { methodA } from './fetcher';

export const useMethodA = (
  config?: ApiTypes.ExampleRequestDto,
): UseResult<ApiTypes.ExampleResponseDto> => {
  const loadData = useLoadData<ApiTypes.ExampleResponseDto>({
    queryKey: [endpoint.methodA],
    queryFn: async () => {
      return await methodA<ApiTypes.ExampleResponseDto>(config);
    },
    enabled: false,
  });
  return loadData;
};
