import { http, HttpResponse } from 'msw';

import { handlers as signUpHandler } from './handlers/signUp/handlers';

export const handlers = [
  http.get('/health', () => {
    return HttpResponse.json({}, { status: 200 });
  }),
  ...signUpHandler,
];

// import { fromOpenApi } from '@mswjs/source/open-api';

// import { openapiSpec } from '@api-docs';

// export const handlers = await fromOpenApi(JSON.parse(JSON.stringify(openapiSpec)));
