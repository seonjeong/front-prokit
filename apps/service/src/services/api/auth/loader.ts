import { useLoadData } from '@/services/core';
import type { UseResult } from '@/services/core';

import type * as ApiTypes from '@/services/models/auth';

import { endpoint } from './endpoint';
import { postAuthLogin, postAuthLogout, postAuthRefresh } from "./fetcher";

export const usePostAuthLogin = (
  config?: ApiTypes.PostAuthLoginRequestDto,
): UseResult<ApiTypes.PostAuthLoginResponseDto> => {
  const loadData = useLoadData<ApiTypes.PostAuthLoginResponseDto>({
    queryKey: [endpoint.postAuthLogin],
    queryFn: async () => {
      return await postAuthLogin<ApiTypes.PostAuthLoginRequestDto>(config);
    },
    enabled: false,
  });
  return loadData;
};

export const usePostAuthLogout = (
  config?: ApiTypes.PostAuthLogoutRequestDto,
): UseResult<ApiTypes.PostAuthLogoutResponseDto> => {
  const loadData = useLoadData<ApiTypes.PostAuthLogoutResponseDto>({
    queryKey: [endpoint.postAuthLogout],
    queryFn: async () => {
      return await postAuthLogout<ApiTypes.PostAuthLogoutRequestDto>(config);
    },
    enabled: false,
  });
  return loadData;
};

export const usePostAuthRefresh = (
  config?: ApiTypes.PostAuthRefreshRequestDto,
): UseResult<ApiTypes.PostAuthRefreshResponseDto> => {
  const loadData = useLoadData<ApiTypes.PostAuthRefreshResponseDto>({
    queryKey: [endpoint.postAuthRefresh],
    queryFn: async () => {
      return await postAuthRefresh<ApiTypes.PostAuthRefreshRequestDto>(config);
    },
    enabled: false,
  });
  return loadData;
};
