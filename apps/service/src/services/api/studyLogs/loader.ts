import { useLoadData } from '@/services/core';
import type { UseResult } from '@/services/core';

import type * as ApiTypes from '@/services/models/studyLogs';

import { endpoint } from './endpoint';
import { getStudyLogs, getStudyLogsStudyLogId, deleteStudyLogsStudyLogId } from "./fetcher";

export const useGetStudyLogs = (
  config?: ApiTypes.GetStudyLogsRequestDto,
): UseResult<ApiTypes.GetStudyLogsResponseDto> => {
  const loadData = useLoadData<ApiTypes.GetStudyLogsResponseDto>({
    queryKey: [endpoint.getStudyLogs],
    queryFn: async () => {
      return await getStudyLogs<ApiTypes.GetStudyLogsRequestDto>(config);
    },
    enabled: false,
  });
  return loadData;
};

export const useGetStudyLogsStudyLogId = (
  config?: ApiTypes.GetStudyLogsStudyLogIdRequestDto,
): UseResult<ApiTypes.GetStudyLogsStudyLogIdResponseDto> => {
  const loadData = useLoadData<ApiTypes.GetStudyLogsStudyLogIdResponseDto>({
    queryKey: [endpoint.getStudyLogsStudyLogId],
    queryFn: async () => {
      return await getStudyLogsStudyLogId<ApiTypes.GetStudyLogsStudyLogIdRequestDto>(config);
    },
    enabled: false,
  });
  return loadData;
};

export const useDeleteStudyLogsStudyLogId = (
  config?: ApiTypes.DeleteStudyLogsStudyLogIdRequestDto,
): UseResult<ApiTypes.DeleteStudyLogsStudyLogIdResponseDto> => {
  const loadData = useLoadData<ApiTypes.DeleteStudyLogsStudyLogIdResponseDto>({
    queryKey: [endpoint.deleteStudyLogsStudyLogId],
    queryFn: async () => {
      return await deleteStudyLogsStudyLogId<ApiTypes.DeleteStudyLogsStudyLogIdRequestDto>(config);
    },
    enabled: false,
  });
  return loadData;
};
