import generateApi from './generateApi.js';
import generateModels from './generateModels.js';
import generateMocks from './generateMocks.js';

import { endpoints } from './endpoint.js';

const [name] = process.argv.slice(2);

const endpoint = endpoints[name] || {};

generateApi(name, endpoint);
generateModels(name, endpoint);
generateMocks(name, endpoint);
