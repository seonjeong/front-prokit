export const component = (name, endpoint) => `import { useLoadData } from '@/services/core';
import type { UseResult } from '@/services/core';

import type * as ApiTypes from '@/services/models/${name}';

import { endpoint } from './endpoint';
import { ${Object.entries(endpoint)
  .map(([key, value]) => key)
  .join(', ')} } from "./fetcher";
${Object.entries(endpoint)
  .map(([key, value]) => {
    const upperKey = key.charAt(0).toUpperCase() + key.slice(1);
    return `
export const use${upperKey} = (
  config?: ApiTypes.${upperKey}RequestDto,
): UseResult<ApiTypes.${upperKey}ResponseDto> => {
  const loadData = useLoadData<ApiTypes.${upperKey}ResponseDto>({
    queryKey: [endpoint.${key}],
    queryFn: async () => {
      return await ${key}<ApiTypes.${upperKey}ResponseDto>(config);
    },
    enabled: false,
  });
  return loadData;
};
`;
  })
  .join('')}`;
