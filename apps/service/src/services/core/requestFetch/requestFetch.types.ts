export type Method = 'get' | 'post' | 'put' | 'delete';

export type RequestFetchRequest = {
  params?: Record<string, unknown>;
  query?: Record<string, unknown>;
  data?: Record<string, unknown> | FormData;
};

export type Configs<TReq extends RequestFetchRequest> = {
  method?: Method | undefined;
  url?: string | undefined;
  params?: TReq['params'] | undefined;
  query?: TReq['query'] | undefined;
  data?: TReq['data'] | undefined;
  headers?: Record<string, unknown> | undefined;
};

export type Options = Record<string, unknown>;

export type RequestFetchResponse<TReq extends RequestFetchRequest, TData = unknown> = {
  data?: TData;
  status: number;
  headers?: Record<string, unknown> | undefined;
  config?: Configs<TReq> | undefined;
};
