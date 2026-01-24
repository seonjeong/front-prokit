const component = (name, endpoint) => `import { http, HttpResponse } from 'msw';

import { ENV } from '@/configs/env';

const apiUrl = ENV.API_URL;

export const handlers = [
${Object.entries(endpoint)
  .map(([key, value]) => {
    return `  http.get(apiUrl + '${value}', () => {
    return HttpResponse.json({}, { status: 200 });
  }),
`;
  })
  .join('')}];`;

export { component };
