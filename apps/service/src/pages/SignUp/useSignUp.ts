import { useFormValues, checkValidationResolver } from '@/hooks/useFormValues';
import type { FormErrors } from '@/hooks/useFormValues';

import { schema } from './validators';

type SignUpFormValues = {
  id: string;
  nickname: string;
  pw: string;
  confirmPW: string;
};

export const useSignUp = () => {
  const { errors, handleSubmit, register } = useFormValues<SignUpFormValues>({
    initialValues: {
      id: '',
      nickname: '',
      pw: '',
      confirmPW: '',
    },
    resolver: checkValidationResolver(schema),
  });

  const onValid = (values: SignUpFormValues) => {
    console.log(values);
  };
  const onInvalid = (errors: FormErrors<SignUpFormValues>) => {
    console.error(errors);
  };

  return {
    errors,
    handleSubmit,
    register,
    onValid,
    onInvalid,
  };
};
