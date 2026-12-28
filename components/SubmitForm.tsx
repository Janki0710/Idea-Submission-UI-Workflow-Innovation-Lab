"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import content from "@/content.json";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { StatusBanner } from "@/components/StatusBanner";
import { Tag } from "@/components/Tag";
import { Textarea } from "@/components/Textarea";

const FIELD_IDS = ["name", "department", "email", "problem"] as const;
type FieldId = (typeof FIELD_IDS)[number];
type Values = Record<FieldId, string>;
type Errors = Partial<Record<FieldId, string>>;

const EMPTY: Values = { name: "", department: "", email: "", problem: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
const SUBMIT_DELAY_MS = 400;

function validateField(id: FieldId, value: string): string | undefined {
  const trimmed = value.trim();
  const valid = id === "email" ? EMAIL_PATTERN.test(trimmed) : trimmed.length > 0;
  return valid ? undefined : content.submit.errors[id];
}

export function SubmitForm() {
  const { fields, helpLabel, helpTags, button, errors: errorCopy } = content.submit;
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pressingSubmitRef = useRef(false);
  const [values, setValues] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<FieldId, boolean>>>({});
  const [errors, setErrors] = useState<Errors>({});
  const [showBanner, setShowBanner] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  function toggle(tag: string) {
    setSelected((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag],
    );
  }

  function revalidate(id: FieldId, value: string) {
    setErrors((current) => ({ ...current, [id]: validateField(id, value) }));
  }

  function fieldProps(id: FieldId) {
    return {
      id,
      value: values[id],
      error: errors[id],
      required: true,
      onChange: (event: { target: { value: string } }) => {
        const value = event.target.value;
        setValues((current) => ({ ...current, [id]: value }));
        if (touched[id]) revalidate(id, value);
      },
      onBlur: (event: { target: { value: string } }) => {
        // Submit validates every field; skipping here keeps the button from moving mid-click.
        if (pressingSubmitRef.current) return;
        setTouched((current) => ({ ...current, [id]: true }));
        revalidate(id, event.target.value);
      },
    };
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const nextErrors: Errors = {};
    for (const id of FIELD_IDS) nextErrors[id] = validateField(id, values[id]);
    setErrors(nextErrors);
    setTouched({ name: true, department: true, email: true, problem: true });

    const firstInvalid = FIELD_IDS.find((id) => nextErrors[id]);
    if (firstInvalid) {
      setShowBanner(true);
      formRef.current?.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }

    setShowBanner(false);
    setSubmitting(true);
    timerRef.current = setTimeout(() => {
      setValues(EMPTY);
      setTouched({});
      setErrors({});
      setSelected([]);
      router.push("/submitted");
    }, SUBMIT_DELAY_MS);
  }

  const hasErrors = FIELD_IDS.some((id) => errors[id]);

  return (
    <form
      className="submit-form"
      ref={formRef}
      onSubmit={onSubmit}
      onPointerDown={(event) => {
        if ((event.target as HTMLElement).closest('button[type="submit"]')) {
          pressingSubmitRef.current = true;
          const release = () => {
            pressingSubmitRef.current = false;
            window.removeEventListener("pointerup", release);
            window.removeEventListener("pointercancel", release);
          };
          window.addEventListener("pointerup", release);
          window.addEventListener("pointercancel", release);
        }
      }}
      noValidate
    >
      {showBanner && hasErrors ? <StatusBanner title={errorCopy.bannerTitle} body={errorCopy.bannerBody} /> : null}
      <Input {...fields.name} {...fieldProps("name")} autoComplete="name" />
      <Input {...fields.department} {...fieldProps("department")} autoComplete="organization" />
      <Input type="email" {...fields.email} {...fieldProps("email")} autoComplete="email" />
      <Textarea {...fields.problem} {...fieldProps("problem")} autoComplete="off" />
      <div className="submit-help" role="group" aria-labelledby="help-label">
        <p className="field-label" id="help-label">
          {helpLabel}
        </p>
        <div className="submit-tags">
          {helpTags.map((tag) => (
            <Tag key={tag} label={tag} selected={selected.includes(tag)} onToggle={() => toggle(tag)} />
          ))}
        </div>
      </div>
      <Button type="submit" disabled={submitting}>
        {button}
      </Button>
    </form>
  );
}
