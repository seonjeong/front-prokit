export const schema = {
  id: [
    {
      type: 'required',
      validator: (value: unknown) => value !== undefined && value !== '',
      message: '아이디를 입력해주세요.',
    },
    {
      type: 'email',
      validator: (value: string) => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(value);
      },
      message: '이메일 형식으로 작성해 주세요.',
    },
  ],
  nickname: [
    {
      type: 'required',
      validator: (value: unknown) => value !== undefined && value !== '',
      message: '닉네임을 입력해주세요.',
    },
  ],
  pw: [
    {
      type: 'required',
      validator: (value: unknown) => value !== undefined && value !== '',
      message: '비밀번호를 입력해주세요.',
    },
    {
      type: 'pattern',
      validator: (value: string) => {
        // 영문, 숫자 조합
        const passwordRegex = /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]{8,16}$/;

        return value.length >= 8 && passwordRegex.test(value);
      },
      message: '비밀번호는 8자 이상, 영문과 숫자 조합이어야 합니다.',
    },
  ],
  confirmPW: [
    {
      type: 'required',
      validator: (value: unknown) => value !== undefined && value !== '',
      message: '비밀번호 확인을 입력해주세요.',
    },
    {
      type: 'pattern',
      validator: (value: string) => {
        const passwordRegex = /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9]{8,16}$/;

        return value.length >= 8 && passwordRegex.test(value);
      },
      message: '비밀번호는 8자 이상, 영문과 숫자 조합이어야 합니다.',
    },
    {
      type: 'confirm',
      validator: (value: string, values: { [key: string]: unknown }) => {
        return value === values.pw;
      },
      message: '비밀번호가 일치하지 않습니다.',
    },
  ],
};
