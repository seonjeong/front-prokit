import { http, HttpResponse } from 'msw';

import { handlers as signUpHandler } from './handlers/signUp/handlers';
import { handlers as authHandler } from './handlers/auth/handlers';
import { handlers as timersHandler } from './handlers/timers/handlers';
import { handlers as studyLogsHandler } from './handlers/studyLogs/handlers';

export const handlers = [
  http.get('/health', () => {
    return HttpResponse.json({}, { status: 200 });
  }),
  ...signUpHandler,
  ...authHandler,
  ...timersHandler,
  ...studyLogsHandler,
];

// import { fromOpenApi } from '@mswjs/source/open-api';

// import { openapiSpec } from '@api-docs';

// export const handlers = await fromOpenApi(JSON.parse(JSON.stringify(openapiSpec)));
