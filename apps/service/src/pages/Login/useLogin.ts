import { useLoginForm } from './useLoginForm';
import { useLoginError } from './useLoginError';
import { useLoginAction } from './useLoginAction';

export const useLogin = () => {
  const { values, touched, errors, setFocus, handleSubmit, register } = useLoginForm();
  const { errorMessage, onInvalid, onServerError } = useLoginError({
    fieldOrder: ['id', 'pw'],
    setFocus,
  });
  const { onValid } = useLoginAction({ onServerError });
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
