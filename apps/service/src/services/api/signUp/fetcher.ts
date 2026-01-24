import { ENV } from '@/configs/env';

import { instance } from '@/services/core';
import type { RequestFetchRequest } from '@/services/core';

import type * as ApiTypes from '@/services/models/signUp';

import { endpoint } from './endpoint';

const apiUrl = ENV.API_URL;

export const postSignUp = async <TReq extends RequestFetchRequest = ApiTypes.PostSignUpRequestDto>(
  config?: TReq,
): Promise<ApiTypes.PostSignUpResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.PostSignUpResponseDto>(apiUrl + endpoint.postSignUp, {
    method: 'post',
    ...config,
  });
  return data;
};

export const getSignUpCheckEmail = async <
  TReq extends RequestFetchRequest = ApiTypes.GetSignUpCheckEmailRequestDto,
>(
  config?: TReq,
): Promise<ApiTypes.GetSignUpCheckEmailResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.GetSignUpCheckEmailResponseDto>(
    apiUrl + endpoint.getSignUpCheckEmail,
    { ...config },
  );
  return data;
};

export const getSignUpCheckNickname = async <
  TReq extends RequestFetchRequest = ApiTypes.GetSignUpCheckNicknameRequestDto,
>(
  config?: TReq,
): Promise<ApiTypes.GetSignUpCheckNicknameResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.GetSignUpCheckNicknameResponseDto>(
    apiUrl + endpoint.getSignUpCheckNickname,
    { ...config },
  );
  return data;
};
