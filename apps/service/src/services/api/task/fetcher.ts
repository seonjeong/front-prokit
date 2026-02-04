import { ENV } from '@/configs/env';

import { instance } from '@/services/core';
import type { RequestFetchRequest } from '@/services/core';

import type * as ApiTypes from '@/services/models/task';

import { endpoint } from './endpoint';

const apiUrl = ENV.API_URL;

export const putStudyLogIdTasks = async <
  TReq extends RequestFetchRequest = ApiTypes.PutStudyLogIdTasksRequestDto,
>(
  config?: TReq,
): Promise<ApiTypes.PutStudyLogIdTasksResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.PutStudyLogIdTasksResponseDto>(
    apiUrl + endpoint.putStudyLogIdTasks + `${config?.params?.studyLogId}`,
    {
      method: 'put',
      ...config,
      params: undefined,
    },
  );
  return data;
};
