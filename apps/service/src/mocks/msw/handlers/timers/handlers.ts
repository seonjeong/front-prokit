import { http, HttpResponse } from 'msw';

import { ENV } from '@/configs/env';

const apiUrl = ENV.API_URL;

export const handlers = [
  http.get(apiUrl + '/timers', () => {
    return HttpResponse.json(
      {
        timerId: 'string',
        studyLogId: 'string',
        splitTimes: [
          {
            date: '2026-02-03T15:40:39.367Z',
            timeSpent: 0,
          },
        ],
        startTime: '2026-02-03T15:40:39.367Z',
        lastUpdateTime: '2026-02-03T15:40:39.367Z',
      },
      { status: 200 },
    );
  }),
  http.post(apiUrl + '/timers', () => {
    return HttpResponse.json(
      {
        message: 'string',
        studyLogId: 'string',
        timerId: 'string',
        startTime: '2026-02-03T15:40:39.369Z',
      },
      { status: 200 },
    );
  }),
  http.put(apiUrl + '/timers/:timerId', () => {
    return HttpResponse.json(
      {
        message: 'string',
        startTime: '2026-02-03T15:40:39.371Z',
        splitTimes: [
          {
            date: '2026-02-03T15:40:39.371Z',
            timeSpent: 0,
          },
        ],
        lastUpdateTime: '2026-02-03T15:40:39.371Z',
      },
      { status: 200 },
    );
  }),
  http.delete(apiUrl + '/timers/:timerId', () => {
    return HttpResponse.json(
      {
        message: 'string',
      },
      { status: 200 },
    );
  }),
  http.post(apiUrl + '/timers/:timerId/stop', () => {
    return HttpResponse.json(
      {
        splitTimes: [
          {
            date: '2026-02-03T15:40:39.373Z',
            timeSpent: 0,
          },
        ],
        review: 'stringstringstr',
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
