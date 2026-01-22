import styles from './Login.module.scss';

import { FormGroup } from '@design-system/components/FormGroup';
import { Input } from '@design-system/components/Input';
import { Button } from '@design-system/components/Button';
import { ButtonLink } from '@design-system/components/ButtonLink';

import { useLogin } from './useLogin';

function Login() {
  const { register, handleSubmit, onValid, onInvalid } = useLogin();
  return (
    <div className={styles['login-box']}>
      <form>
        <FormGroup title={<FormGroup.Title>아이디</FormGroup.Title>}>
          <Input {...register('id')} placeholder="이메일 주소를 입력해 주세요." />
        </FormGroup>
        <FormGroup title={<FormGroup.Title>비밀번호</FormGroup.Title>}>
          <Input type="password" {...register('pw')} placeholder="비밀번호를 입력해 주세요." />
        </FormGroup>
        <Button variant="primary" type="submit" onClick={handleSubmit(onValid, onInvalid)}>
          로그인
        </Button>
        <hr />
        <ButtonLink>회원가입</ButtonLink>
      </form>
    </div>
  );
}

export { Login };
