import type { ReactNode } from 'react';

import { GuestRoute, ProtectedRoute } from '@/auth';

import { SignUp } from '@/pages/SignUp';
import { Login } from '@/pages/Login';
import { Timer } from '@/pages/Timer';

import { ROUTES } from '@/constants/routes';

export type Route = {
  path: string;
  element: ReactNode;
};

function Dummy() {
  return null;
}

export const routes: Route[] = [
  {
    path: ROUTES.HOME,
    element: (
      <ProtectedRoute>
        <Dummy />
      </ProtectedRoute>
    ),
  },
  {
    path: ROUTES.SIGN_UP,
    element: (
      <GuestRoute>
        <SignUp />
      </GuestRoute>
    ),
  },
  {
    path: ROUTES.LOGIN,
    element: (
      <GuestRoute>
        <Login />
      </GuestRoute>
    ),
  },
  {
    path: ROUTES.TIMER,
    element: (
      <ProtectedRoute>
        <Timer />
      </ProtectedRoute>
    ),
  },
];
