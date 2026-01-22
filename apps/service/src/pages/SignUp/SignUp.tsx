import { useState } from 'react';
import type { ChangeEvent } from 'react';

import styles from './SignUp.module.scss';

import { FormGroup } from '@design-system/components/FormGroup';
import { Text } from '@design-system/components/Text';
import { Input } from '@design-system/components/Input';
import { Checkbox } from '@design-system/components/Checkbox';
import { Button } from '@design-system/components/Button';
import { ButtonLink } from '@design-system/components/ButtonLink';

import { getSignUpCheckEmail, getSignUpCheckNickname } from '@/services/api/signUp';

import { useSignUp } from './useSignUp';
import { useDuplicatedCheck } from './useDuplicatedCheck';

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

  const {
    duplicated: emailCheck,
    duplicatedMessage: emailCheckMessage,
    checkDuplicated: checkDuplicatedEmail,
    clearDuplicated: clearDuplicatedEmail,
  } = useDuplicatedCheck({
    type: 'email',
    value: values?.id,
    api: getSignUpCheckEmail,
    onServerError,
  });

  const {
    duplicated: nicknameCheck,
    duplicatedMessage: nicknameCheckMessage,
    checkDuplicated: checkDuplicatedNickname,
    clearDuplicated: clearDuplicatedNickname,
  } = useDuplicatedCheck({
    type: 'nickname',
    value: values?.nickname,
    api: getSignUpCheckNickname,
    onServerError,
  });

  const [termCheck, setTermCheck] = useState(false);
  const handleTermCheckClick = (e: ChangeEvent<HTMLInputElement>) => {
    setTermCheck(e.target.checked);
  };

  const isValid =
    Object.values(errors).every((error) => error === null) &&
    emailCheck &&
    nicknameCheck &&
    termCheck;

  const registeredId = register('id');
  const registeredNickname = register('nickname');

  return (
    <div className={styles['signup-box']}>
      <form>
        <FormGroup
          title={<FormGroup.Title>아이디</FormGroup.Title>}
          right={
            <Button
              variant="secondary"
              disabled={errors.id !== null}
              onClick={checkDuplicatedEmail}
            >
              중복확인
            </Button>
          }
          bottom={
            <Text
              {...(touched.id &&
                (emailCheck
                  ? { variant: 'success' }
                  : (emailCheckMessage || errors.id?.message) && {
                      variant: 'error',
                    }))}
            >
              {touched.id && (emailCheckMessage || errors.id?.message)}
            </Text>
          }
        >
          <Input
            {...registeredId}
            {...(touched.id && errors.id !== null && { status: 'error' })}
            onChange={(e) => {
              registeredId.onChange(e);
              clearDuplicatedEmail();
            }}
          />
        </FormGroup>
        <FormGroup
          title={<FormGroup.Title>닉네임</FormGroup.Title>}
          right={
            <Button
              variant="secondary"
              disabled={errors.nickname !== null}
              onClick={checkDuplicatedNickname}
            >
              중복확인
            </Button>
          }
          bottom={
            <Text
              {...(touched.nickname &&
                (nicknameCheck
                  ? { variant: 'success' }
                  : (nicknameCheckMessage || errors.nickname?.message) && {
                      variant: 'error',
                    }))}
            >
              {touched.nickname && (nicknameCheckMessage || errors.nickname?.message)}
            </Text>
          }
        >
          <Input
            {...registeredNickname}
            {...(touched.nickname && errors.nickname !== null && { status: 'error' })}
            onChange={(e) => {
              registeredNickname.onChange(e);
              clearDuplicatedNickname();
            }}
          />
        </FormGroup>
        <FormGroup
          title={<FormGroup.Title>비밀번호</FormGroup.Title>}
          bottom={
            <Text {...(touched.pw && errors.pw && { variant: 'error' })}>
              {touched.pw && errors.pw?.message}
            </Text>
          }
        >
          <Input
            type="password"
            {...register('pw')}
            {...(touched.pw && errors.pw !== null && { status: 'error' })}
          />
        </FormGroup>
        <FormGroup
          title={<FormGroup.Title>비밀번호 확인</FormGroup.Title>}
          bottom={
            <Text {...(touched.confirmPW && errors.confirmPW && { variant: 'error' })}>
              {touched.confirmPW && errors.confirmPW?.message}
            </Text>
          }
        >
          <Input
            type="password"
            {...(touched.confirmPW && errors.confirmPW !== null && { status: 'error' })}
            {...register('confirmPW')}
          />
        </FormGroup>

        <FormGroup
          title={
            <FormGroup.Title
              right={<Checkbox checked={termCheck} onChange={handleTermCheckClick} />}
            >
              이용약관
            </FormGroup.Title>
          }
        ></FormGroup>

        <hr />
        {errorMessage}
        <div>
          <ButtonLink>회원이신가요?</ButtonLink>
          <ButtonLink onClick={handleSubmit(onValid, onInvalid)} disabled={!isValid}>
            로그인 바로가기
          </ButtonLink>
        </div>
      </form>
    </div>
  );
}

export { SignUp };
