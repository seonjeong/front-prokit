import { http, HttpResponse } from 'msw';

import { ENV } from '@/configs/env';

const apiUrl = ENV.API_URL;

export const handlers = [
  http.get(apiUrl + '/:studyLogId/tasks', () => {
    return HttpResponse.json(
      {
        tasks: [
          {
            content: 'string',
            isCompleted: true,
          },
        ],
      },
      { status: 200 },
    );
  }),
];
