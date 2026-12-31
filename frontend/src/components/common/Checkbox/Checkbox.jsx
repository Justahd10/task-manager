import "./Checkbox.css";
import { useFormValidation } from "../../../contexts/FormValidationContext.jsx";
import { useFormContext, useFormState } from "react-hook-form";
import { useEffect } from "react";

/**
 * @typedef {Omit<import("react").InputHTMLAttributes<HTMLInputElement>, "name" | "type"> & {
 *   formRegister?: boolean,
 *   displayError?: boolean,
 *   name: string
 * }} CheckboxProps
 */

/** @param {CheckboxProps} props */
export default function Checkbox({
  formRegister = false,
  displayError = false,
  ...props
}) {
  if (!formRegister) return <SimpleCheckbox {...props} />;

  return <RegisteredCheckbox {...props} displayError={displayError} />;
}

function SimpleCheckbox({
  className,
  name,
  onChange,
  ...inputProps
}) {
  return (
    <label className={className}>
      <input
        type="checkbox"
        name={name}
        {...inputProps}
        onChange={onChange}
      />
    </label>
  );
}

function RegisteredCheckbox({
  displayError,
  className,
  name,
  onChange,
  ...inputProps
}) {
  const { appendFields } = useFormValidation();
  const context = useFormContext();
  const { errors } = useFormState();
  const errMsg = errors[name]?.message;
  const registration = context.register(name);

  useEffect(() => appendFields([name]), []);

  return (
    <>
      <label className={className}>
        <input
          type="checkbox"
          {...registration}
          {...inputProps}
          onChange={(event) => {
            registration.onChange(event);
            onChange?.(event);
          }}
        />
      </label>
      {displayError && errMsg && <span>{errMsg}</span>}
    </>
  );
}