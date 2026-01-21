import { useState, useEffect } from 'react';
import type { ChangeEvent, FocusEvent, FormEvent } from 'react';

import type { Options, Return, FormTouched, FormErrors } from './useFormValues.types';

export const useFormValues = <FormValues extends Record<string, unknown>>({
  initialValues,
  resolver,
  mode = 'onSubmit',
}: Options<FormValues>): Return<FormValues> => {
  const [formValues, setFormValues] = useState<FormValues>(initialValues);
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormValues((prev) => {
      return {
        ...prev,
        [e.target.id]: e.target.value,
      };
    });
  };

  const [formTouched, setFormTouched] = useState<FormTouched<FormValues>>(
    (Object.keys(formValues) as (keyof FormValues)[]).reduce((acc, fieldKey) => {
      acc[fieldKey] = false;
      return acc;
    }, {} as FormTouched<FormValues>),
  );
  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    setFormTouched((prev) => {
      return {
        ...prev,
        [e.target.id]: true,
      };
    });
  };

  const [formErrors, setFormErrors] = useState<FormErrors<FormValues>>(
    (Object.keys(formValues) as (keyof FormValues)[]).reduce((acc, fieldKey) => {
      acc[fieldKey] = null;
      return acc;
    }, {} as FormErrors<FormValues>),
  );

  const handleSubmit = (
    onValid: (values: FormValues) => void,
    onInvalid: (errors: FormErrors<FormValues>) => void,
  ) => {
    return (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const formTouched = (Object.keys(formValues) as (keyof FormValues)[]).reduce(
        (acc, fieldKey) => {
          acc[fieldKey] = true;
          return acc;
        },
        {} as FormTouched<FormValues>,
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

  const register = (name: string) => {
    return {
      id: name,
      value: formValues[name] as string,
      onChange: handleChange,
      onBlur: handleBlur,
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
    register,
    handleSubmit,
  };
};
