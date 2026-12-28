"use client";

import { useState } from "react";
import content from "@/content.json";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Tag } from "@/components/Tag";
import { Textarea } from "@/components/Textarea";

export function SubmitForm() {
  const { fields, helpLabel, helpTags, button } = content.submit;
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(tag: string) {
    setSelected((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag],
    );
  }

  return (
    <form className="submit-form" noValidate>
      <Input id="name" {...fields.name} autoComplete="name" required />
      <Input id="department" {...fields.department} autoComplete="organization" required />
      <Input id="email" type="email" {...fields.email} autoComplete="email" required />
      <Textarea id="problem" {...fields.problem} autoComplete="off" required />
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
      <Button type="button">{button}</Button>
    </form>
  );
}
