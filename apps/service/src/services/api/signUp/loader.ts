import { useLoadData } from '@/services/core';
import type { UseResult } from '@/services/core';

import type * as ApiTypes from '@/services/models/signUp';

import { endpoint } from './endpoint';
import { postSignUp, getSignUpCheckEmail, getSignUpCheckNickname } from "./fetcher";

export const usePostSignUp = (
  config?: ApiTypes.PostSignUpRequestDto,
): UseResult<ApiTypes.PostSignUpResponseDto> => {
  const loadData = useLoadData<ApiTypes.PostSignUpResponseDto>({
    queryKey: [endpoint.postSignUp],
    queryFn: async () => {
      return await postSignUp<ApiTypes.PostSignUpRequestDto>(config);
    },
    enabled: false,
  });
  return loadData;
};

export const useGetSignUpCheckEmail = (
  config?: ApiTypes.GetSignUpCheckEmailRequestDto,
): UseResult<ApiTypes.GetSignUpCheckEmailResponseDto> => {
  const loadData = useLoadData<ApiTypes.GetSignUpCheckEmailResponseDto>({
    queryKey: [endpoint.getSignUpCheckEmail],
    queryFn: async () => {
      return await getSignUpCheckEmail<ApiTypes.GetSignUpCheckEmailRequestDto>(config);
    },
    enabled: false,
  });
  return loadData;
};

export const useGetSignUpCheckNickname = (
  config?: ApiTypes.GetSignUpCheckNicknameRequestDto,
): UseResult<ApiTypes.GetSignUpCheckNicknameResponseDto> => {
  const loadData = useLoadData<ApiTypes.GetSignUpCheckNicknameResponseDto>({
    queryKey: [endpoint.getSignUpCheckNickname],
    queryFn: async () => {
      return await getSignUpCheckNickname<ApiTypes.GetSignUpCheckNicknameRequestDto>(config);
    },
    enabled: false,
  });
  return loadData;
};
