export type Method = 'get' | 'post' | 'put' | 'delete';

export type RequestFetchRequest = {
  params?: Record<string, unknown>;
  query?: Record<string, unknown>;
  data?: Record<string, unknown> | FormData;
};

export type Configs = {
  method?: Method;
  url: string;
  params?: Record<string, unknown>;
  query?: Record<string, unknown>;
  data?: Record<string, unknown>;
  headers?: Record<string, unknown>;
};

export type Options = Record<string, unknown>;

export type RequestFetchResponse<T = unknown> = {
  data?: T;
  status: number;
  headers?: Record<string, unknown>;
  config?: Configs | undefined;
};
