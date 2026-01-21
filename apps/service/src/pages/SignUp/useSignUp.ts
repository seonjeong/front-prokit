import { useSignUpForm } from './useSignUpForm';
import { useSignUpError } from './useSignUpError';
import { useSignUpAction } from './useSignUpAction';

export const useSignUp = () => {
  const { touched, errors, handleSubmit, register } = useSignUpForm();
  const { errorMessage, onInvalid, onServerError } = useSignUpError();
  const { onValid } = useSignUpAction({ onServerError });

  return {
    touched,
    errors,
    register,
    errorMessage,
    handleSubmit,
    onValid,
    onInvalid,
  };
};
