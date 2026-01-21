export const schema = {
  id: [
    {
      type: 'required',
      validator: (value: unknown) => value !== undefined && value !== '',
      message: '아이디를 입력해주세요.',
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
  ],
  confirmPW: [
    {
      type: 'required',
      validator: (value: unknown) => value !== undefined && value !== '',
      message: '비밀번호 확인을 입력해주세요.',
    },
  ],
};
