import { useFormValidation } from "../../../contexts/FormValidationContext.jsx";
import { useFormContext, useFormState } from "react-hook-form";
import { useEffect } from "react";

/**
 * @typedef {import("react").InputHTMLAttributes<HTMLInputElement> & {
 *   formRegister?: boolean,
 *   displayError?: boolean,
 *   name: string
 * }} InputProps
 */

/** @param {InputProps} props */
export default function Input({
  formRegister = false,
  displayError = false,
  ...props
}) {
  if (!formRegister) return <SimpleInput {...props} />;

  return <RegisteredInput {...props} displayError={displayError} />;
}

function SimpleInput({
  className,
  children,
  type,
  name,
  onChange,
  ...inputProps
}) {
  return (
    <label className={className}>
      {children}
      <input
        type={type}
        name={name}
        {...inputProps}
        onChange={onChange}
      />
    </label>
  );
}

function RegisteredInput({
  displayError,
  className,
  children,
  type,
  name,
  onChange,
  ...inputProps
}) {
  const context = useFormContext();
  const { errors } = useFormState();
  const errMsg = errors[name]?.message;
  const registration = context.register(name);
  const { appendFields } = useFormValidation();

  useEffect(() => appendFields([name]), []);

  return (
    <>
      <label className={className}>
        {children}
        <input
          type={type}
          {...registration}
          {...inputProps}
          onChange={(event) => {
            registration.onChange(event);
            onChange?.(event);
          }}
        />
      </label>
      {displayError && errMsg && (
        <span>{errMsg}</span>
      )}
    </>
  );
}