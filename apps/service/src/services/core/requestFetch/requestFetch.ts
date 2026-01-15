import type { Configs, RequestFetchResponse } from './requestFetch.types';

const requestFetch = async <T = unknown>(
  url: string,
  config?: Configs,
  // options?: Options,
): Promise<RequestFetchResponse<T>> => {
  const { method = 'get', url: configUrl, params, query, data, headers } = config || {};

  let finalUrl = configUrl || url;

  if (params) {
    const paramsstring = Object.values(params).join('/');
    finalUrl += `/${paramsstring}`;
  }

  if (query) {
    const querystring = new URLSearchParams(query as Record<string, string>).toString();
    finalUrl += `?${querystring}`;
  }

  const customHeaders = {
    'Content-Type': 'application/json',
    credentials: 'include',
    ...headers,
  };

  const res = await fetch(finalUrl, {
    method,
    headers: customHeaders,
    ...(data && { body: JSON.stringify(data) }),
  });

  let responseData;
  try {
    responseData = customHeaders['Content-Type'] === 'json' ? await res.json() : await res.text();
  } catch (error) {
    responseData = null;
    throw error;
  }

  const response = {
    data: responseData,
    status: res.status,
    headers: customHeaders,
    config,
  };

  if (res.ok) {
    return response;
  } else {
    throw response;
  }
};

export default requestFetch;
