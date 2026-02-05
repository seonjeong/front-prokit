import { ENV } from '@/configs/env';

import { instance } from '@/services/core';
import type { RequestFetchRequest } from '@/services/core';

import type * as ApiTypes from '@/services/models/studyLogs';

import { endpoint } from './endpoint';

const apiUrl = ENV.API_URL;

export const getStudyLogs = async <
  TReq extends RequestFetchRequest = ApiTypes.GetStudyLogsRequestDto,
>(
  config?: TReq,
): Promise<ApiTypes.GetStudyLogsResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.GetStudyLogsResponseDto>(
    apiUrl + endpoint.getStudyLogs,
    {
      ...config,
    },
  );
  return data;
};

export const getStudyLogsStudyLogId = async <
  TReq extends RequestFetchRequest = ApiTypes.GetStudyLogsStudyLogIdRequestDto,
>(
  config?: TReq,
): Promise<ApiTypes.GetStudyLogsStudyLogIdResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.GetStudyLogsStudyLogIdResponseDto>(
    apiUrl + endpoint.getStudyLogsStudyLogId + `/${config?.params?.studyLogId}`,
    {
      ...config,
      params: undefined,
    },
  );
  return data;
};

export const deleteStudyLogsStudyLogId = async <
  TReq extends RequestFetchRequest = ApiTypes.DeleteStudyLogsStudyLogIdRequestDto,
>(
  config?: TReq,
): Promise<ApiTypes.DeleteStudyLogsStudyLogIdResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.DeleteStudyLogsStudyLogIdResponseDto>(
    apiUrl + endpoint.deleteStudyLogsStudyLogId + `/${config?.params?.studyLogId}`,
    {
      method: 'delete',
      ...config,
      params: undefined,
    },
  );
  return data;
};
