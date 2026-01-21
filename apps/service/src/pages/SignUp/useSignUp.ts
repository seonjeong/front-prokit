import { useSignUpForm } from './useSignUpForm';
import { useSignUpError } from './useSignUpError';
import { useSignUpAction } from './useSignUpAction';

export const useSignUp = () => {
  const { values, touched, errors, handleSubmit, register } = useSignUpForm();
  const { errorMessage, onInvalid, onServerError } = useSignUpError();
  const { onValid } = useSignUpAction({ onServerError });

  return {
    values,
    touched,
    errors,
    register,
    errorMessage,
    onServerError,
    handleSubmit,
    onValid,
    onInvalid,
  };
};
