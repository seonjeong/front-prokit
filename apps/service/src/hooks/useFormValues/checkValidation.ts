import type { FormErrors, Validator } from './useFormValues.types';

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
