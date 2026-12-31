import "./Select.css";
import { useFormValidation } from "../../../contexts/FormValidationContext.jsx";
import { useFormContext, useFormState } from "react-hook-form";
import { useEffect } from "react";

/**
 * @typedef {Omit<import("react").SelectHTMLAttributes<HTMLSelectElement>, "name"> & {
 *   formRegister?: boolean,
 *   displayError?: boolean,
 *   name: string
 * }} SelectProps
 */

/** @param {SelectProps} props */
export default function Select({
  formRegister = false,
  displayError = false,
  ...props
}) {
  if (!formRegister) return <SimpleSelect {...props} />;

  return <RegisteredSelect {...props} displayError={displayError} />;
}

function SimpleSelect({
  children,
  className,
  name,
  onChange,
  ...selectProps
}) {
  return (
    <label className={className}>
      <select
        {...selectProps}
        name={name}
        onChange={onChange}
      >
        {children}
      </select>
    </label>
  );
}

function RegisteredSelect({
  displayError,
  children,
  className,
  name,
  onChange,
  ...selectProps
}) {
  const { appendFields } = useFormValidation();
  const context = useFormContext();
  const registration = context.register(name);
  const { errors } = useFormState();
  const errMsg = errors[name]?.message;

  useEffect(() => appendFields([name]), []);

  return (
    <>
      <label className={className}>
        <select
          {...registration}
          {...selectProps}
          onChange={(event) => {
            registration.onChange(event);
            onChange?.(event);
          }}
        >
          {children}
        </select>
      </label>
      {displayError && errMsg && (
        <span>{errMsg}</span>
      )}
    </>
  );
}