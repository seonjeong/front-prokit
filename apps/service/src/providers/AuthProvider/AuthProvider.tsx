import { useState, useMemo, useCallback } from 'react';
import type { ReactNode } from 'react';

import { authContext } from './AuthContext';

export type Props = {
  children: ReactNode;
};

export const AuthProvider = (props: Props) => {
  const { children } = props;

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  const login = useCallback(
    ({ accessToken, refreshToken }: { accessToken: string; refreshToken: string }) => {
      console.log(accessToken, refreshToken);
      setIsAuthenticated(true);
    },
    [],
  );

  const value = useMemo(() => ({ isAuthenticated, login }), [isAuthenticated, login]);

  return <authContext.Provider value={value}>{children}</authContext.Provider>;
};
