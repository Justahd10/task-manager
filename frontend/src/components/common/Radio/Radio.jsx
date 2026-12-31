import "./Radio.css";
import { useFormValidation } from "../../../contexts/FormValidationContext.jsx";
import { useFormContext, useFormState } from "react-hook-form";
import { useEffect } from "react";

/**
 * @typedef {Omit<import("react").InputHTMLAttributes<HTMLInputElement>, "name" | "type"> & {
 *   formRegister?: boolean,
 *   displayError?: boolean,
 *   name: string
 * }} RadioProps
 */

/** @param {RadioProps} props */
export default function Radio({
  formRegister = false,
  displayError = false,
  ...props
}) {
  if (!formRegister) return <SimpleRadio {...props} />;

  return <RegisteredRadio {...props} displayError={displayError} />;
}

function SimpleRadio({
  name,
  onChange,
  ...inputProps
}) {
  return (
    <label>
      <input
        type="radio"
        name={name}
        {...inputProps}
        onChange={onChange}
      />
    </label>
  );
}

function RegisteredRadio({
  displayError,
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
      <label>
        <input
          type="radio"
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