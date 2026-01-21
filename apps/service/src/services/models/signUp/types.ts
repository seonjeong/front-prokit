////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//// PostSignUp ////////////////////

export interface PostSignUpParams {
  [key: string]: unknown;
}
export interface PostSignUpQuery {
  [key: string]: unknown;
}
export interface PostSignUpBody {
  [key: string]: unknown;
  email: string;
  nickname: string;
  password: string;
  confirmPassword: string;
}
export interface PostSignUpRequestDto {
  params?: PostSignUpParams;
  query?: PostSignUpQuery;
  body?: PostSignUpBody;
}

export interface PostSignUpResponseDto {
  success: boolean;
  message?: string;
  error?: {
    message: string;
    statusCode: number;
  };
}

export interface PostSignUpModel {}

//// PostSignUp -- /////////////////

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//// GetSignUpCheckEmail ////////////////////

export interface GetSignUpCheckEmailParams {
  [key: string]: unknown;
}
export interface GetSignUpCheckEmailQuery {
  [key: string]: unknown;
  email: string;
}
export interface GetSignUpCheckEmailBody {
  [key: string]: unknown;
}
export interface GetSignUpCheckEmailRequestDto {
  params?: GetSignUpCheckEmailParams;
  query?: GetSignUpCheckEmailQuery;
  body?: GetSignUpCheckEmailBody;
}

export interface GetSignUpCheckEmailResponseDto {
  success: boolean;
  available: boolean;
  message: string;
}

export interface GetSignUpCheckEmailModel {}

//// GetSignUpCheckEmail -- /////////////////

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//// GetSignUpCheckNickname ////////////////////

export interface GetSignUpCheckNicknameParams {
  [key: string]: unknown;
}
export interface GetSignUpCheckNicknameQuery {
  [key: string]: unknown;
  nickname: string;
}
export interface GetSignUpCheckNicknameBody {
  [key: string]: unknown;
}
export interface GetSignUpCheckNicknameRequestDto {
  params?: GetSignUpCheckNicknameParams;
  query?: GetSignUpCheckNicknameQuery;
  body?: GetSignUpCheckNicknameBody;
}

export interface GetSignUpCheckNicknameResponseDto {
  success: boolean;
  available: boolean;
  message: string;
}

export interface GetSignUpCheckNicknameModel {}

//// GetSignUpCheckNickname -- /////////////////
