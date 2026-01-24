import type { FormValues, FormErrors, Validator } from './useFormValues.types';

export const checkValidationResolver = <TFormValues extends FormValues>(schema: {
  [FieldKey in keyof TFormValues]: Validator<TFormValues[FieldKey], TFormValues>[];
}) => {
  type FieldKey = keyof TFormValues;
  type FieldValue = TFormValues[FieldKey];
  return (formValues: TFormValues) => {
    const formErrors = (
      Object.entries(formValues) as Array<[keyof TFormValues, TFormValues[keyof TFormValues]]>
    ).reduce((acc, [fieldKey, fieldValue]: [keyof TFormValues, TFormValues[keyof TFormValues]]) => {
      const validators = schema[fieldKey] as Validator<FieldValue, TFormValues>[];
      if (validators === null) return acc;

      const unvalid = validators.find(
        ({ validator }) => validator(fieldValue, formValues) !== true,
      );
      acc[fieldKey] =
        unvalid === undefined ? null : { type: unvalid.type, message: unvalid.message };

      return acc;
    }, {} as FormErrors<TFormValues>);

    return formErrors;
  };
};
