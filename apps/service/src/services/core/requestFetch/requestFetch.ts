import { RequestFetchError } from './RequestFetchError';

import type { Configs, RequestFetchRequest, RequestFetchResponse } from './requestFetch.types';

import { postAuthRefresh } from '@/services/api/auth';

let requestPromise: Promise<string | null | void> | null = null;

const refershService = async () => {
  if (requestPromise) return requestPromise;
  requestPromise = (async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) return;
      const res = await postAuthRefresh({
        data: { refreshToken },
      });
      if (!res) return;

      const accessToken = res.accessToken;
      localStorage.setItem('accessToken', accessToken);

      return accessToken;
    } catch {
      return null;
    } finally {
      requestPromise = null;
    }
  })();

  return requestPromise;
};

const requestFetch = async <TReq extends RequestFetchRequest, TData = unknown>(
  url: string,
  config?: Configs<TReq>,
  // options?: Options,
): Promise<RequestFetchResponse<TReq, TData>> => {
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
    ...headers,
  };

  const res = await fetch(finalUrl, {
    method,
    ...(!!Object.values(customHeaders).filter(Boolean).length && {
      headers: customHeaders as Record<string, string>,
    }),
    credentials: 'include',
    ...(data && {
      body: data instanceof FormData ? data : JSON.stringify(data),
    }),
  });

  let responseData;
  try {
    responseData = await res.json();
  } catch (e) {
    console.error(e);
    responseData = await res.text();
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
    throw new RequestFetchError<TData>(response);
  }
};

export default requestFetch;

export const create = () => {
  return async <TReq extends RequestFetchRequest, TData = unknown>(
    url: string,
    config?: Configs<TReq>,
  ): Promise<TData | void> => {
    try {
      const accessToken = localStorage.getItem('accessToken');
      if (accessToken) {
        config = {
          ...config,
          headers: {
            ...(config?.headers || {}),
            Authorization: `Bearer ${accessToken}`,
          },
        };
      }
      const res = await requestFetch<TReq, TData>(url, config);
      if (res.data) return res.data;
    } catch (error) {
      if (error instanceof RequestFetchError && error.status === 401) {
        const accessToken = await refershService();
        if (!accessToken) {
          window.location.href = '/login';
          return Promise.reject(error);
        }

        const retryRes = await requestFetch<TReq, TData>(url, {
          ...config,
          headers: {
            ...(config?.headers || {}),
            Authorizaton: `Bearer ${accessToken}`,
          },
        });
        return retryRes.data;
      }
      throw error;
    }
  };
};
