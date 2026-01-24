import { http, HttpResponse } from 'msw';

import { ENV } from '@/configs/env';

const apiUrl = ENV.API_URL;

export const handlers = [
  http.post(apiUrl + '/auth/login', () => {
    return HttpResponse.json(
      {
        success: true,
        message: 'string',
        accessToken: 'string',
        refreshToken: 'string',
        isFirstLogin: true,
        isDuplicateLogin: true,
      },
      { status: 200 },
    );
  }),
  http.post(apiUrl + '/auth/logout', () => {
    return HttpResponse.json(
      {
        success: true,
        message: 'string',
      },
      { status: 200 },
    );
  }),
  http.post(apiUrl + '/auth/refresh', () => {
    return HttpResponse.json(
      {
        success: true,
        accessToken: 'string2',
      },
      { status: 200 },
    );
  }),
];
