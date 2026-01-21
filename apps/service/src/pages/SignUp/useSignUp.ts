import { useNavigate } from 'react-router-dom';

import { useFormValues, checkValidationResolver } from '@/hooks/useFormValues';
import type { FormErrors } from '@/hooks/useFormValues';

import { postSignUp } from '@/services/api/signUp';

import { toSignUpRequest } from './toSignUpRequest';
import { schema } from './validators';

export type SignUpFormValues = {
  id: string;
  nickname: string;
  pw: string;
  confirmPW: string;
};

export const useSignUp = () => {
  const navigate = useNavigate();

  const { errors, handleSubmit, register } = useFormValues<SignUpFormValues>({
    initialValues: {
      id: '',
      nickname: '',
      pw: '',
      confirmPW: '',
    },
    resolver: checkValidationResolver(schema),
  });

  const onValid = async (values: SignUpFormValues) => {
    await postSignUp({
      data: toSignUpRequest(values),
    });

    navigate('/login');
  };
  const onInvalid = (errors: FormErrors<SignUpFormValues>) => {
    console.error('onInvalid', errors);
  };

  return {
    errors,
    register,
    handleSubmit,
    onValid,
    onInvalid,
  };
};
