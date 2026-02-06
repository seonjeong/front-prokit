import { ENV } from '@/configs/env';

import { instance } from '@/services/core';
import type { RequestFetchRequest } from '@/services/core';

import type * as ApiTypes from '@/services/models/timers';

import { endpoint } from './endpoint';

const apiUrl = ENV.API_URL;

export const getTimers = async <TReq extends RequestFetchRequest = ApiTypes.GetTimersRequestDto>(
  config?: TReq,
): Promise<ApiTypes.GetTimersResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.GetTimersResponseDto>(apiUrl + endpoint.getTimers, {
    ...config,
  });
  return data;
};

export const postTimers = async <TReq extends RequestFetchRequest = ApiTypes.PostTimersRequestDto>(
  config?: TReq,
): Promise<ApiTypes.PostTimersResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.PostTimersResponseDto>(apiUrl + endpoint.postTimers, {
    method: 'post',
    ...config,
  });
  return data;
};

export const putTimersTimerId = async <
  TReq extends RequestFetchRequest = ApiTypes.PutTimersTimerIdRequestDto,
>(
  config?: TReq,
): Promise<ApiTypes.PutTimersTimerIdResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.PutTimersTimerIdResponseDto>(
    apiUrl + endpoint.putTimersTimerId,
    {
      method: 'put',
      ...config,
    },
  );
  return data;
};

export const deleteTimersTimerId = async <
  TReq extends RequestFetchRequest = ApiTypes.DeleteTimersTimerIdRequestDto,
>(
  config?: TReq,
): Promise<ApiTypes.DeleteTimersTimerIdResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.DeleteTimersTimerIdResponseDto>(
    apiUrl + endpoint.deleteTimersTimerId,
    {
      method: 'delete',
      ...config,
    },
  );
  return data;
};

export const postTimersTimerIdStop = async <
  TReq extends RequestFetchRequest = ApiTypes.PostTimersTimerIdStopRequestDto,
>(
  config?: TReq,
): Promise<ApiTypes.PostTimersTimerIdStopResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.PostTimersTimerIdStopResponseDto>(
    apiUrl + endpoint.postTimersTimerIdStop + `/${config?.params?.timerId}/stop`,
    {
      method: 'post',
      ...config,
      params: undefined,
    },
  );
  return data;
};
