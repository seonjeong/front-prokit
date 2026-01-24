import { useState, useMemo, useCallback } from 'react';
import type { ReactNode } from 'react';

import { authContext } from './AuthContext';

const ACCESS_TOKEN = 'accessToken';
const REFRESH_TOKEN = 'refreshToken';

export type Props = {
  children: ReactNode;
};

export const AuthProvider = (props: Props) => {
  const { children } = props;

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() =>
    Boolean(localStorage.getItem(ACCESS_TOKEN)),
  );

  const login = useCallback(
    ({ accessToken, refreshToken }: { accessToken: string; refreshToken: string }) => {
      localStorage.setItem(ACCESS_TOKEN, accessToken);
      localStorage.setItem(REFRESH_TOKEN, refreshToken);
      setIsAuthenticated(true);
    },
    [],
  );

  const value = useMemo(() => ({ isAuthenticated, login }), [isAuthenticated, login]);

  return <authContext.Provider value={value}>{children}</authContext.Provider>;
};
