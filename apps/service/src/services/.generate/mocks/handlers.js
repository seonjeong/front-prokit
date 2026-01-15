const component = (name, endpoint) => `import { http, HttpResponse } from 'msw';

export const handlers = [
${Object.entries(endpoint)
  .map(([key, value]) => {
    return `  http.get('/health', () => {
    return HttpResponse.json({}, { status: 200 });
  }),
`;
  })
  .join('')}];`;

export { component };
