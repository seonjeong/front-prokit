import type { SignUpFormValues, SignUpFormErrors } from './SignUp';

export const checkValidation = (formValues: SignUpFormValues) => {
  const formErrors: SignUpFormErrors = {
    id: null,
    nickname: null,
    pw: null,
    confirmPW: null,
  };

  if (!formValues.id) {
    formErrors.id = {
      type: 'required',
      message: '아이디를 입력해주세요.',
    };
  }

  if (!formValues.nickname) {
    formErrors.nickname = {
      type: 'required',
      message: '닉네임을 입력해주세요.',
    };
  }

  if (!formValues.pw) {
    formErrors.pw = {
      type: 'required',
      message: '비밀번호를 입력해주세요.',
    };
  }

  if (!formValues.confirmPW) {
    formErrors.confirmPW = {
      type: 'required',
      message: '비밀번호 확인을 입력해주세요.',
    };
  }

  return formErrors;
};
