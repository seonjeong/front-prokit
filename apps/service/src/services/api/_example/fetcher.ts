import { ENV } from '@/configs/env';

import { instance } from '@/services/core';
import type { RequestFetchRequest } from '@/services/core';

import type * as ApiTypes from '@/services/models/_example';

import { endpoint } from './endpoint';

const apiUrl = ENV.API_URL;

export const methodA = async <TReq extends RequestFetchRequest = ApiTypes.ExampleRequestDto>(
  config?: TReq,
): Promise<ApiTypes.ExampleResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.ExampleResponseDto>(apiUrl + endpoint.methodA, {
    ...config,
  });
  return data;
};
