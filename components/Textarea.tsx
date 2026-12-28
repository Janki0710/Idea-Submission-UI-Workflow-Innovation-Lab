import type { TextareaHTMLAttributes } from "react";

type TextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id" | "className"> & {
  id: string;
  label: string;
  helper?: string;
  error?: string;
};

export function Textarea({ id, label, helper, error, ...rest }: TextareaProps) {
  const message = error ?? helper;
  const messageId = `${id}-message`;

  return (
    <div className={error ? "field is-error" : "field"}>
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <textarea
        className="field-control field-textarea"
        id={id}
        name={id}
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
