import { useState, useMemo, useCallback } from 'react';
import type { ReactNode } from 'react';

import { authContext } from './AuthContext';

export type Props = {
  children: ReactNode;
};

export const AuthProvider = (props: Props) => {
  const { children } = props;

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  const login = useCallback(() => {
    setIsAuthenticated(true);
  }, []);

  const value = useMemo(() => ({ isAuthenticated, login }), [isAuthenticated, login]);

  return <authContext.Provider value={value}>{children}</authContext.Provider>;
};
