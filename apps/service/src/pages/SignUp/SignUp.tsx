import { useFormValues, checkValidationResolver } from '@/hooks/useFormValues';
import type { FormErrors } from '@/hooks/useFormValues';

import styles from './SignUp.module.scss';

import { FormGroup } from '@design-system/components/FormGroup';
import { Text } from '@design-system/components/Text';
import { Input } from '@design-system/components/Input';
import { Checkbox } from '@design-system/components/Checkbox';
import { Button } from '@design-system/components/Button';
import { ButtonLink } from '@design-system/components/ButtonLink';

import { schema } from './validators';

type SignUpFormValues = {
  id: string;
  nickname: string;
  pw: string;
  confirmPW: string;
};

function SignUp() {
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
          bottom={<Text>{errors.id?.message}</Text>}
        >
          <Input {...register('id')} />
        </FormGroup>
        <FormGroup
          title={<FormGroup.Title>닉네임</FormGroup.Title>}
          right={
            <Button variant="secondary" disabled={true}>
              중복확인
            </Button>
          }
          bottom={<Text>{errors.nickname?.message}</Text>}
        >
          <Input {...register('nickname')} />
        </FormGroup>
        <FormGroup
          title={<FormGroup.Title>비밀번호</FormGroup.Title>}
          bottom={<Text>{errors.id?.message}</Text>}
        >
          <Input type="password" {...register('pw')} />
        </FormGroup>
        <FormGroup
          title={<FormGroup.Title>비밀번호 확인</FormGroup.Title>}
          bottom={<Text>{errors.confirmPW?.message}</Text>}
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
