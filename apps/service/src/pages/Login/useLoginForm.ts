import { useFormValues, checkValidationResolver } from '@/hooks/useFormValues';

import { schema } from './validators';

export type LoginFormValues = {
  id: string;
  pw: string;
};

const resolver = checkValidationResolver(schema);

export const useLoginForm = () => {
  return useFormValues<LoginFormValues>({
    initialValues: { id: '', pw: '' },
    resolver,
    mode: 'onChange',
  });
};
