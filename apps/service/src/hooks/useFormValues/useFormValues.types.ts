import type { ChangeEvent, FormEvent } from 'react';

export type Value = string | number | readonly string[] | undefined;

export type FormValues = Record<string, unknown>;

export type FormErrors<TFormValues> = {
  [fieldKey in keyof TFormValues]: { type: string; message: string } | null;
};

export type FormTouched<TFormValues> = {
  [fieldKey in keyof TFormValues]: boolean;
};

export type Validator<TValue, TFormValues extends FormValues> = {
  type: string;
  validator: (value: TValue, values?: TFormValues) => false | true;
  message: string;
};

type Mode = 'onSubmit' | 'onChange';

export type Options<TFormValues extends FormValues> = {
  initialValues: TFormValues;
  resolver: (formValues: TFormValues) => FormErrors<TFormValues>;
  mode?: Mode;
};

export type RefMap<TFormValues extends FormValues> = {
  [K in keyof TFormValues]?: HTMLInputElement;
};

export type SetFocus<TFormValues extends FormValues> = (name: keyof TFormValues) => void;

export type Register<TFormValues extends FormValues> = (name: keyof TFormValues) => {
  id: keyof TFormValues;
  value: Value;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  ref: (ref: HTMLInputElement) => void;
};

export type HandleSubmit<TFormValues extends FormValues> = (
  onValid: (values: TFormValues) => void,
  onInvalid: (errors: FormErrors<TFormValues>) => void,
) => (e: FormEvent<HTMLFormElement>) => void;

export type Return<TFormValues extends FormValues> = {
  values: TFormValues;
  errors: FormErrors<TFormValues>;
  touched: FormTouched<TFormValues>;
  setFocus: SetFocus<TFormValues>;
  register: Register<TFormValues>;
  handleSubmit: HandleSubmit<TFormValues>;
};
