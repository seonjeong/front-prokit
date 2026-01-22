import { ENV } from '@/configs/env';

import { instance } from '@/services/core';
import type { RequestFetchRequest } from '@/services/core';

import type * as ApiTypes from '@/services/models/auth';

import { endpoint } from './endpoint';

const apiUrl = ENV.API_URL;

export const postAuthLogin = async <
  TReq extends RequestFetchRequest = ApiTypes.PostAuthLoginRequestDto,
>(
  config?: TReq,
): Promise<ApiTypes.PostAuthLoginResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.PostAuthLoginResponseDto>(
    apiUrl + endpoint.postAuthLogin,
    {
      method: 'post',
      ...config,
    },
  );
  return data;
};

export const postAuthLogout = async <
  TReq extends RequestFetchRequest = ApiTypes.PostAuthLogoutRequestDto,
>(
  config?: TReq,
): Promise<ApiTypes.PostAuthLogoutResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.PostAuthLogoutResponseDto>(
    apiUrl + endpoint.postAuthLogout,
    {
      method: 'post',
      ...config,
    },
  );
  return data;
};

export const postAuthRefresh = async <
  TReq extends RequestFetchRequest = ApiTypes.PostAuthRefreshRequestDto,
>(
  config?: TReq,
): Promise<ApiTypes.PostAuthRefreshResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.PostAuthRefreshResponseDto>(
    apiUrl + endpoint.postAuthRefresh,
    {
      method: 'post',
      ...config,
    },
  );
  return data;
};
