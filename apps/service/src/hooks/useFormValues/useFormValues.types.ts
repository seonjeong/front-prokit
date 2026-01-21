import type { ChangeEvent, FormEvent } from 'react';

export type Value = string | number | readonly string[] | undefined;

export type FormValues = Record<string, unknown>;

export type FormErrors<FormValues> = {
  [fieldKey in keyof FormValues]: { type: string; message: string } | null;
};

export type FormTouched<FormValues> = {
  [fieldKey in keyof FormValues]: boolean;
};

export type Validator = {
  type: string;
  validator: (value: unknown) => false | true;
  message: string;
};

type Mode = 'onSubmit' | 'onChange';

export type Options<FormValues> = {
  initialValues: FormValues;
  resolver: <FormValues extends Record<string, unknown>>(
    formValues: FormValues,
  ) => FormErrors<FormValues>;
  mode?: Mode;
};

export type Register = (name: string) => {
  id: string;
  value: Value;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

export type HandleSubmit<FormValues> = (
  onValid: (values: FormValues) => void,
  onInvalid: (errors: FormErrors<FormValues>) => void,
) => (e: FormEvent<HTMLFormElement>) => void;

export type Return<FormValues extends Record<string, unknown>> = {
  values: FormValues;
  errors: FormErrors<FormValues>;
  touched: FormTouched<FormValues>;
  register: Register;
  handleSubmit: HandleSubmit<FormValues>;
};
