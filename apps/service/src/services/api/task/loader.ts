import { useLoadData } from '@/services/core';
import type { UseResult } from '@/services/core';

import type * as ApiTypes from '@/services/models/task';

import { endpoint } from './endpoint';
import { putStudyLogIdTasks } from "./fetcher";

export const usePutStudyLogIdTasks = (
  config?: ApiTypes.PutStudyLogIdTasksRequestDto,
): UseResult<ApiTypes.PutStudyLogIdTasksResponseDto> => {
  const loadData = useLoadData<ApiTypes.PutStudyLogIdTasksResponseDto>({
    queryKey: [endpoint.putStudyLogIdTasks],
    queryFn: async () => {
      return await putStudyLogIdTasks<ApiTypes.PutStudyLogIdTasksRequestDto>(config);
    },
    enabled: false,
  });
  return loadData;
};
