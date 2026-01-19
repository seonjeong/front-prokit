import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

import styles from './SignUp.module.scss';

import { FormGroup } from '@design-system/components/FormGroup';
import { Text } from '@design-system/components/Text';
import { Input } from '@design-system/components/Input';
import { Checkbox } from '@design-system/components/Checkbox';
import { Button } from '@design-system/components/Button';
import { ButtonLink } from '@design-system/components/ButtonLink';

import { checkValidationResolver, schema } from './validators';

export type SignUpFormValues = { id: string; nickname: string; pw: string; confirmPW: string };

export type FormErrors<FormValues> = {
  [fieldKey in keyof FormValues]: { type: string; message: string } | null;
};

function SignUp() {
  const [formValues, setFormValues] = useState<SignUpFormValues>({
    id: '',
    nickname: '',
    pw: '',
    confirmPW: '',
  });
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormValues((prev) => {
      return {
        ...prev,
        [e.target.id]: e.target.value,
      };
    });
  };

  const [formErrors, setFormErrors] = useState<FormErrors<SignUpFormValues>>({
    id: null,
    nickname: null,
    pw: null,
    confirmPW: null,
  });

  const handleSubmit = (
    onValid: (values: SignUpFormValues) => void,
    onInvalid: (errors: FormErrors<SignUpFormValues>) => void,
  ) => {
    return (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const formErrors = checkValidationResolver(schema)(formValues);
      setFormErrors(formErrors);

      const isValid = Object.values(formErrors).every((error) => error === null);

      if (isValid) {
        onValid(formValues);
      } else {
        onInvalid(formErrors);
      }
    };
  };

  const onValid = (values: SignUpFormValues) => {
    console.log(values);
  };
  const onInvalid = (errors: FormErrors<SignUpFormValues>) => {
    console.error(errors);
  };

  const { id, nickname, pw, confirmPW } = formValues;

  return (
    <div className={styles['signup-box']}>
      <form>
        <FormGroup
          title={<FormGroup.Title>아이디</FormGroup.Title>}
          right={
            <Button variant="secondary" disabled={true}>
              중복확인
            </Button>
          }
          bottom={<Text>{formErrors.id?.message}</Text>}
        >
          <Input id="id" value={id} onChange={handleChange} />
        </FormGroup>
        <FormGroup
          title={<FormGroup.Title>닉네임</FormGroup.Title>}
          right={
            <Button variant="secondary" disabled={true}>
              중복확인
            </Button>
          }
          bottom={<Text>{formErrors.nickname?.message}</Text>}
        >
          <Input id="nickname" value={nickname} onChange={handleChange} />
        </FormGroup>
        <FormGroup
          title={<FormGroup.Title>비밀번호</FormGroup.Title>}
          bottom={<Text>{formErrors.id?.message}</Text>}
        >
          <Input type="password" id="pw" value={pw} onChange={handleChange} />
        </FormGroup>
        <FormGroup
          title={<FormGroup.Title>비밀번호 확인</FormGroup.Title>}
          bottom={<Text>{formErrors.confirmPW?.message}</Text>}
        >
          <Input type="password" id="confirmPW" value={confirmPW} onChange={handleChange} />
        </FormGroup>

        <FormGroup
          title={
            <FormGroup.Title right={<Checkbox checked={true} onChange={() => {}} />}>
              이용약관
            </FormGroup.Title>
          }
        ></FormGroup>

        <hr />
        <div>
          <ButtonLink>회원이신가요?</ButtonLink>
          <ButtonLink strong onClick={handleSubmit(onValid, onInvalid)}>
            로그인 바로가기
          </ButtonLink>
        </div>
      </form>
    </div>
  );
}

export { SignUp };
