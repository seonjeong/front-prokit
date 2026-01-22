import { useEffect } from 'react';
import type { ReactNode } from 'react';

import { useNavigate } from 'react-router-dom';

import { useAuthContext } from '@/providers/AuthProvider';

type Props = {
  children: ReactNode;
};

export const ProtectedRoute = (props: Props) => {
  const { children } = props;

  const navigate = useNavigate();

  const { isAuthenticated } = useAuthContext();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  return children;
};
