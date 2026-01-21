import { http, HttpResponse } from 'msw';

import { ENV } from '@/configs/env';

const apiUrl = ENV.API_URL;

export const handlers = [
  http.post(apiUrl + '/signup', () => {
    return HttpResponse.json(
      {
        success: true,
        message: '회원가입이 완료되었습니다.',
      },
      { status: 200 },
    );
  }),
  http.get(apiUrl + '/signup/check-email', () => {
    return HttpResponse.json(
      {
        success: true,
        available: true,
        message: '사용 가능한 이메일입니다.',
      },
      { status: 200 },
    );
  }),
  http.get(apiUrl + '/signup/check-nickname', () => {
    return HttpResponse.json(
      {
        success: true,
        available: true,
        message: '사용 가능한 닉네임입니다.',
      },
      { status: 200 },
    );
  }),
];
