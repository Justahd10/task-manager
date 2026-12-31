import { useFormContext, useFormState } from "react-hook-form";

/**
 * @typedef {import('react').TextareaHTMLAttributes<HTMLTextAreaElement> & {
 *   formRegister?: boolean,
 *   displayError?: boolean,
 *   name: string
 * }} TextAreaProps
 */

/** @param {TextAreaProps} props */
export default function TextArea({
  formRegister = false,
  displayError = false,
  ...props
}) {
  if (!formRegister) return <SimpleTextArea {...props} />;

  return <RegisteredTextArea {...props} displayError={displayError} />;
}

function SimpleTextArea({
  children,
  className,
  name,
  onChange,
  ...props
}) {
  return (
    <label name={name} className={className}>
      <textarea {...props} onChange={onChange}>
        {children}
      </textarea>
    </label>
  );
}

function RegisteredTextArea({
  displayError,
  children,
  className,
  name,
  onChange,
  ...textareaProps
}) {
  const context = useFormContext();
  const { errors } = useFormState();
  const errMsg = errors[name]?.message;
  const registration = context.register(name);

  return (
    <>
      <label className={className}>
        <textarea
          name={name}
          {...registration}
          {...textareaProps}
          onChange={(event) => {
            registration.onChange(event);
            onChange?.(event);
          }}
        >
          {children}
        </textarea>
      </label>
      {displayError && errMsg && <span>{errMsg}</span>}
    </>
  );
}