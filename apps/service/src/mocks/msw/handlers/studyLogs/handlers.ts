import { http, HttpResponse } from 'msw';

import { ENV } from '@/configs/env';

const apiUrl = ENV.API_URL;

export const handlers = [
  http.get(apiUrl + '/study-logs', () => {
    return HttpResponse.json(
      {
        success: true,
        data: {
          studyLogs: [
            {
              id: 'string',
              date: '2026-02-05',
              todayGoal: 'string',
              studyTime: 0,
              totalTasks: 0,
              incompleteTasks: 0,
              completionRate: 0,
            },
          ],
          pagination: {
            currentPage: 0,
            totalPages: 0,
            totalItems: 0,
            hasNext: true,
            hasPrev: true,
          },
        },
      },
      { status: 200 },
    );
  }),
  http.get(apiUrl + '/study-logs/:studyLogId', () => {
    return HttpResponse.json(
      {
        success: true,
        data: {
          id: 'string',
          date: '2026-02-05',
          todayGoal: 'string',
          studyTime: 0,
          tasks: [
            {
              id: 'string',
              content: 'string',
              isCompleted: true,
            },
          ],
          review: 'string',
          completionRate: 0,
        },
      },
      { status: 200 },
    );
  }),
  http.delete(apiUrl + '/study-logs/:studyLogId', () => {
    return HttpResponse.json(
      {
        success: true,
        message: 'string',
      },
      { status: 200 },
    );
  }),
];
