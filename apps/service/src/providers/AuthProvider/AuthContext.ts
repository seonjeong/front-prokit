import { createContext } from 'react';

type ContextValue =
  | {
      isAuthenticated: boolean;
      login: () => void;
    }
  | undefined;

export const authContext = createContext<ContextValue>(undefined);
