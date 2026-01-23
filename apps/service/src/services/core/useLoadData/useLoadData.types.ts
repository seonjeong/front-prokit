export type Props<T = unknown> = {
  queryKey: string | string[];
  queryFn: () => Promise<T>;
  enabled?: boolean;
};

// interface Options {
//   request?: Record<string, unknown>;
//   loader?: Record<string, unknown>;
// }

export type UseResult<T = unknown> = {
  data: T | null;
  error: Error | null;
  isLoading: boolean;
  refetch: () => Promise<T | void>;
};
