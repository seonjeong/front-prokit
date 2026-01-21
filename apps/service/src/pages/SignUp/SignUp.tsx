import { useState } from 'react';
import type { MouseEvent } from 'react';

import styles from './SignUp.module.scss';

import { FormGroup } from '@design-system/components/FormGroup';
import { Text } from '@design-system/components/Text';
import { Input } from '@design-system/components/Input';
import { Checkbox } from '@design-system/components/Checkbox';
import { Button } from '@design-system/components/Button';
import { ButtonLink } from '@design-system/components/ButtonLink';

import { RequestFetchError } from '@/services/core';
import { getSignUpCheckEmail, getSignUpCheckNickname } from '@/services/api/signUp';

import { useSignUp } from './useSignUp';

function SignUp() {
  const {
    values,
    touched,
    errors,
    register,
    errorMessage,
    onServerError,
    handleSubmit,
    onValid,
    onInvalid,
  } = useSignUp();

  const [emailCheck, setEmailCheck] = useState(false);
  const [emailCheckError, setEmailCheckError] = useState('');
  const handleEmailCheck = async (e: MouseEvent) => {
    e.preventDefault();

    try {
      const data = await getSignUpCheckEmail({
        query: { email: values.id },
      });
      if (data?.available) {
        setEmailCheck(true);
      } else {
        if (data?.message) setEmailCheckError(data?.message);
      }
    } catch (error) {
      if (error instanceof RequestFetchError) {
        onServerError(error.data?.error?.message);
      }
    }
  };

  const [nicknameCheck, setNicknameCheck] = useState(false);
  const [nicknameCheckError, setNicknameCheckError] = useState('');
  const handleNicknameCheck = async (e: MouseEvent) => {
    e.preventDefault();

    try {
      const data = await getSignUpCheckNickname({
        query: { nickname: values.nickname },
      });
      if (data?.available) {
        setNicknameCheck(true);
      } else {
        if (data?.message) setNicknameCheckError(data?.message);
      }
    } catch (error) {
      if (error instanceof RequestFetchError) {
        onServerError(error.data?.error?.message);
      }
    }
  };

  const isValid =
    Object.values(errors).every((error) => error === null) && emailCheck && nicknameCheck;

  return (
    <div className={styles['signup-box']}>
      <form>
        <FormGroup
          title={<FormGroup.Title>아이디</FormGroup.Title>}
          right={
            <Button variant="secondary" disabled={errors.id !== null} onClick={handleEmailCheck}>
              중복확인
            </Button>
          }
          bottom={<Text>{touched.id && (emailCheckError || errors.id?.message)}</Text>}
        >
          <Input {...register('id')} />
        </FormGroup>
        <FormGroup
          title={<FormGroup.Title>닉네임</FormGroup.Title>}
          right={
            <Button
              variant="secondary"
              disabled={errors.nickname !== null}
              onClick={handleNicknameCheck}
            >
              중복확인
            </Button>
          }
          bottom={
            <Text>{touched.nickname && (nicknameCheckError || errors.nickname?.message)}</Text>
          }
        >
          <Input {...register('nickname')} />
        </FormGroup>
        <FormGroup
          title={<FormGroup.Title>비밀번호</FormGroup.Title>}
          bottom={<Text>{touched.pw && errors.pw?.message}</Text>}
        >
          <Input type="password" {...register('pw')} />
        </FormGroup>
        <FormGroup
          title={<FormGroup.Title>비밀번호 확인</FormGroup.Title>}
          bottom={<Text>{touched.confirmPW && errors.confirmPW?.message}</Text>}
        >
          <Input type="password" {...register('confirmPW')} />
        </FormGroup>

        <FormGroup
          title={
            <FormGroup.Title right={<Checkbox checked={true} onChange={() => {}} />}>
              이용약관
            </FormGroup.Title>
          }
        ></FormGroup>

        <hr />
        {errorMessage}
        <div>
          <ButtonLink>회원이신가요?</ButtonLink>
          <ButtonLink strong onClick={handleSubmit(onValid, onInvalid)} disabled={!isValid}>
            로그인 바로가기
          </ButtonLink>
        </div>
      </form>
    </div>
  );
}

export { SignUp };
