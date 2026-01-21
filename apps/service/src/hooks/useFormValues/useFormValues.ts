import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

import type { Options, Return, FormErrors } from './useFormValues.types';

export const useFormValues = <FormValues extends Record<string, unknown>>({
  initialValues,
  resolver,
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
    };
  };

  return {
    values: formValues,
    errors: formErrors,
    register,
    handleSubmit,
  };
};
