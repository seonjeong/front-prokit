import { useState, useRef, useEffect } from 'react';
import type { ChangeEvent, FocusEvent, FormEvent } from 'react';

import type {
  Options,
  Return,
  Value,
  FormValues,
  FormTouched,
  FormErrors,
} from './useFormValues.types';

export const useFormValues = <TFormValues extends FormValues>({
  initialValues,
  resolver,
  mode = 'onSubmit',
}: Options<TFormValues>): Return<TFormValues> => {
  const [formValues, setFormValues] = useState<TFormValues>(initialValues);
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormValues((prev) => {
      return {
        ...prev,
        [e.target.id]: e.target.value,
      };
    });
  };

  const [formTouched, setFormTouched] = useState<FormTouched<TFormValues>>(
    (Object.keys(formValues) as (keyof TFormValues)[]).reduce((acc, fieldKey) => {
      acc[fieldKey] = false;
      return acc;
    }, {} as FormTouched<TFormValues>),
  );
  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    setFormTouched((prev) => {
      return {
        ...prev,
        [e.target.id]: true,
      };
    });
  };

  const [formErrors, setFormErrors] = useState<FormErrors<TFormValues>>(
    (Object.keys(formValues) as (keyof TFormValues)[]).reduce((acc, fieldKey) => {
      acc[fieldKey] = null;
      return acc;
    }, {} as FormErrors<TFormValues>),
  );

  const handleSubmit = (
    onValid: (values: TFormValues) => void,
    onInvalid: (errors: FormErrors<TFormValues>) => void,
  ) => {
    return (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const formTouched = (Object.keys(formValues) as (keyof TFormValues)[]).reduce(
        (acc, fieldKey) => {
          acc[fieldKey] = true;
          return acc;
        },
        {} as FormTouched<TFormValues>,
      );
      setFormTouched(formTouched);

      const formErrors = resolver(formValues);
      setFormErrors(formErrors);

      const isValid = Object.values(formErrors).every((error) => error === null);

      if (isValid) {
        onValid(formValues);
      } else {
        onInvalid(formErrors);
      }
    };
  };

  const refs = useRef<Record<keyof TFormValues, HTMLInputElement>>(
    {} as Record<keyof TFormValues, HTMLInputElement>,
  );
  const ref = (ref: HTMLInputElement) => {
    if (!ref) return;
    if (!ref.id) return;
    refs.current[ref.id as keyof TFormValues] = ref;
  };
  const setFocus = (name: string) => {
    refs.current[name]?.focus();
  };

  const register = (name: string) => {
    return {
      id: name,
      value: formValues[name] as Value,
      onChange: handleChange,
      onBlur: handleBlur,
      ref,
    };
  };

  useEffect(() => {
    if (mode !== 'onChange') return;
    const formErrors = resolver(formValues);
    setFormErrors(formErrors);
  }, [mode, resolver, formValues]);

  return {
    values: formValues,
    errors: formErrors,
    touched: formTouched,
    setFocus,
    register,
    handleSubmit,
  };
};
