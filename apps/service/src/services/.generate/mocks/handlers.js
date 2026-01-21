const component = (name, endpoint) => `import { http, HttpResponse } from 'msw';

export const handlers = [
${Object.entries(endpoint)
  .map(([key, value]) => {
    return `  http.get('${value}', () => {
    return HttpResponse.json({}, { status: 200 });
  }),
`;
  })
  .join('')}];`;

export { component };
