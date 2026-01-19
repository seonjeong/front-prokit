import type { FormErrors } from './SignUp';

type Validator = {
  type: string;
  validator: (value: unknown) => false | true;
  message: string;
};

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

export const checkValidationResolver = (schema: { [fieldKey: string]: Validator[] }) => {
  return <FormValues extends Record<string, unknown>>(formValues: FormValues) => {
    const formErrors: FormErrors<FormValues> = (
      Object.keys(formValues) as (keyof FormValues)[]
    ).reduce((acc, fieldKey) => {
      acc[fieldKey] = null;
      return acc;
    }, {} as FormErrors<FormValues>);

    (Object.entries(formValues) as Array<[keyof FormValues, FormValues[keyof FormValues]]>).reduce(
      (acc, [fieldKey, fieldValue]) => {
        const validators = schema[fieldKey] as Validator[];
        if (validators === null) return acc;

        const unvalid = validators.find(({ validator }) => validator(fieldValue) !== true);
        acc[fieldKey] =
          unvalid === undefined ? null : { type: unvalid.type, message: unvalid.message };

        return acc;
      },
      {} as FormErrors<FormValues>,
    );

    return formErrors;
  };
};
