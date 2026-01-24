export const component = (name, endpoint) => `import { ENV } from '@/configs/env';

import { instance } from '@/services/core';
import type { RequestFetchRequest } from '@/services/core';

import type * as ApiTypes from '@/services/models/${name}';

import { endpoint } from './endpoint';

const apiUrl = ENV.API_URL;
${Object.entries(endpoint)
  .map(([key, value]) => {
    const upperKey = key.charAt(0).toUpperCase() + key.slice(1);
    return `
export const ${key} = async <TReq extends RequestFetchRequest = ApiTypes.${upperKey}RequestDto>(
  config?: TReq,
): Promise<ApiTypes.${upperKey}ResponseDto | void> => {
  const data = await instance<TReq, ApiTypes.${upperKey}ResponseDto>(apiUrl + endpoint.${key}, {
    ...config,
  });
  return data;
}; 
`;
  })
  .join('')}`;
