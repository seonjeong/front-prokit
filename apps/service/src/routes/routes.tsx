import type { ReactNode } from 'react';

import { SignUp } from '@/pages/SignUp';

import { ROUTES } from '@/constants/routes';

export type Route = {
  path: string;
  element: ReactNode;
};

function Dummy() {
  return null;
}

export const routes: Route[] = [
  { path: ROUTES.HOME, element: <Dummy /> },
  { path: ROUTES.SIGN_UP, element: <SignUp /> },
];
