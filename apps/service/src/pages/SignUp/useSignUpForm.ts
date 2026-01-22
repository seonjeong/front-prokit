import { useFormValues, checkValidationResolver } from '@/hooks/useFormValues';

import { schema } from './validators';

export type SignUpFormValues = {
  id: string;
  nickname: string;
  pw: string;
  confirmPW: string;
};

const resolver = checkValidationResolver(schema);

export const useSignUpForm = () => {
  return useFormValues<SignUpFormValues>({
    initialValues: {
      id: '',
      nickname: '',
      pw: '',
      confirmPW: '',
    },
    resolver,
    mode: 'onChange',
  });
};
