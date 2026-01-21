class RequestFetchError<TData = unknown> extends Error {
  status: number;
  data?: TData;
  headers?: unknown;
  config?: unknown;
  constructor(error: { data: TData; status: number; headers: unknown; config: unknown }) {
    super('RequestFetchError');
    this.data = error.data;
    this.status = error.status;
    this.headers = error.headers;
    this.config = error.config;
  }
}
export { RequestFetchError };
