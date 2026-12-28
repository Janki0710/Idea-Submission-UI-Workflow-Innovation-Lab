import type { InputHTMLAttributes } from "react";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "className"> & {
  id: string;
  label: string;
  helper?: string;
  error?: string;
};

export function Input({ id, label, helper, error, ...rest }: InputProps) {
  const message = error ?? helper;
  const messageId = `${id}-message`;

  return (
    <div className={error ? "field is-error" : "field"}>
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <input
        className="field-control field-input"
        id={id}
        name={id}
        type="text"
        aria-describedby={message ? messageId : undefined}
        aria-invalid={error ? true : undefined}
        {...rest}
      />
      {message ? (
        <p className="field-helper" id={messageId}>
          {message}
        </p>
      ) : null}
    </div>
  );
}
