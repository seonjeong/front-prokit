import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

import styles from './SignUp.module.scss';

import { FormGroup } from '@design-system/components/FormGroup';
import { Text } from '@design-system/components/Text';
import { Input } from '@design-system/components/Input';
import { Checkbox } from '@design-system/components/Checkbox';
import { Button } from '@design-system/components/Button';
import { ButtonLink } from '@design-system/components/ButtonLink';

type SignUpFormValues = { id: string; nickname: string; pw: string; confirmPW: string };

type SignUpFormErrors = {
  id: { type: string; message: string } | null;
  nickname: { type: string; message: string } | null;
  pw: { type: string; message: string } | null;
  confirmPW: { type: string; message: string } | null;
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

  const [formErrors, setFormErrors] = useState<SignUpFormErrors>({
    id: null,
    nickname: null,
    pw: null,
    confirmPW: null,
  });
  const checkValidation = () => {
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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formErrors = checkValidation();
    setFormErrors(formErrors);

    console.log(formValues);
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
          <ButtonLink strong onClick={handleSubmit}>
            로그인 바로가기
          </ButtonLink>
        </div>
      </form>
    </div>
  );
}

export { SignUp };
