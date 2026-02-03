import { useLoadData } from '@/services/core';
import type { UseResult } from '@/services/core';

import type * as ApiTypes from '@/services/models/timers';

import { endpoint } from './endpoint';
import {
  getTimers,
  postTimers,
  putTimersTimerId,
  deleteTimersTimerId,
  postTimersTimerIdStop,
} from './fetcher';

export const useGetTimers = (
  config?: ApiTypes.GetTimersRequestDto,
): UseResult<ApiTypes.GetTimersResponseDto> => {
  const loadData = useLoadData<ApiTypes.GetTimersResponseDto>({
    queryKey: [endpoint.getTimers],
    queryFn: async () => {
      return await getTimers<ApiTypes.GetTimersRequestDto>(config);
    },
    enabled: false,
  });
  return loadData;
};

export const usePostTimers = (
  config?: ApiTypes.PostTimersRequestDto,
): UseResult<ApiTypes.PostTimersResponseDto> => {
  const loadData = useLoadData<ApiTypes.PostTimersResponseDto>({
    queryKey: [endpoint.postTimers],
    queryFn: async () => {
      return await postTimers<ApiTypes.PostTimersRequestDto>(config);
    },
    enabled: false,
  });
  return loadData;
};

export const usePutTimersTimerId = (
  config?: ApiTypes.PutTimersTimerIdRequestDto,
): UseResult<ApiTypes.PutTimersTimerIdResponseDto> => {
  const loadData = useLoadData<ApiTypes.PutTimersTimerIdResponseDto>({
    queryKey: [endpoint.putTimersTimerId],
    queryFn: async () => {
      return await putTimersTimerId<ApiTypes.PutTimersTimerIdRequestDto>(config);
    },
    enabled: false,
  });
  return loadData;
};

export const useDeleteTimersTimerId = (
  config?: ApiTypes.DeleteTimersTimerIdRequestDto,
): UseResult<ApiTypes.DeleteTimersTimerIdResponseDto> => {
  const loadData = useLoadData<ApiTypes.DeleteTimersTimerIdResponseDto>({
    queryKey: [endpoint.deleteTimersTimerId],
    queryFn: async () => {
      return await deleteTimersTimerId<ApiTypes.DeleteTimersTimerIdRequestDto>(config);
    },
    enabled: false,
  });
  return loadData;
};

export const usePostTimersTimerIdStop = (
  config?: ApiTypes.PostTimersTimerIdStopRequestDto,
): UseResult<ApiTypes.PostTimersTimerIdStopResponseDto> => {
  const loadData = useLoadData<ApiTypes.PostTimersTimerIdStopResponseDto>({
    queryKey: [endpoint.postTimersTimerIdStop],
    queryFn: async () => {
      return await postTimersTimerIdStop<ApiTypes.PostTimersTimerIdStopRequestDto>(config);
    },
    enabled: false,
  });
  return loadData;
};
