import { createContext } from 'react';

type ContextValue =
  | {
      isAuthenticated: boolean;
      login: ({ accessToken, refreshToken }: { accessToken: string; refreshToken: string }) => void;
    }
  | undefined;

export const authContext = createContext<ContextValue>(undefined);
