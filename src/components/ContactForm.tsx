"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = { kind: "idle" | "sending" | "sent" | "failed" | "handoff"; text?: string };

function validate(v: Record<Field, string>): Errors {
  const errors: Errors = {};
  if (!v.name) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) errors.email = "Enter an email address like name@company.com.";
  if (!v.message) errors.message = "Write a short message.";
  return errors;
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const read = (key: Field) => String(data.get(key) ?? "").trim();
    const values = { name: read("name"), email: read("email"), message: read("message") };

    const found = validate(values);
    setErrors(found);
    const first = (Object.keys(found) as Field[])[0];
    if (first) {
      setStatus({ kind: "idle" });
      form.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }

    if (!site.formEndpoint) {
      const body = `${values.message}\n\n${values.name}\n${values.email}`;
      setCopied(false);
      setStatus({ kind: "handoff", text: body });
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Message from ${values.name}`)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ kind: "sent" });
    } catch {
      setStatus({ kind: "failed" });
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(status.text ?? "");
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const props = (id: Field) => ({
    id,
    name: id,
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
  });
  const error = (id: Field) => errors[id] && <span className="error" id={`${id}-error`}>{errors[id]}</span>;

  return (
    <form className="form" onSubmit={onSubmit} action={`mailto:${site.email}`} method="post" encType="text/plain" noValidate>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input {...props("name")} type="text" autoComplete="name" />
        {error("name")}
      </div>
      <div className="field">
        <label htmlFor="email">Your email</label>
        <input {...props("email")} type="email" autoComplete="email" />
        {error("email")}
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea {...props("message")} rows={5} />
        {error("message")}
      </div>
      <button className="button solid" type="submit" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending" : "Send message"}
      </button>
      <div role="status" className="form-status">
        {status.kind === "sent" && <p>Message sent. Thank you, I’ll reply by email.</p>}
        {status.kind === "failed" && <p>The message did not go through. Please email {site.email} instead.</p>}
        {status.kind === "handoff" && (
          <p>
            Your message should now be open in your email app, ready to send. If nothing opened, copy it and send it to{" "}
            {site.email}.{" "}
            <button type="button" className="text-button" onClick={copy}>{copied ? "Copied" : "Copy message"}</button>
          </p>
        )}
      </div>
    </form>
  );
}
