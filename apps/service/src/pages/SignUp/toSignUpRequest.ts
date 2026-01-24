import type { SignUpFormValues } from './useSignUpForm';
import type { PostSignUpBody } from '@/services/models/signUp';

export const toSignUpRequest = ({
  id,
  nickname,
  pw,
  confirmPW,
}: SignUpFormValues): PostSignUpBody => {
  return { email: id, nickname, password: pw, confirmPassword: confirmPW };
};
