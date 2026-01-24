import type { Props } from './AppProvider.types';

import { AuthProvider } from '@/providers/AuthProvider';

export function AppProvider({ children }: Props) {
  return <AuthProvider>{children}</AuthProvider>;
}
