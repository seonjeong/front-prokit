import type { LoginFormValues } from './useLoginForm';
import type { PostAuthLoginBody } from '@/services/models/auth';

export const toAuthLoginRequest = ({ id, pw }: LoginFormValues): PostAuthLoginBody => {
  return { email: id, password: pw };
};
