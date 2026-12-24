"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { businessConfig } from "@/config/business";
import {
  inquiryCategories,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact";

const empty: ContactValues = {
  name: "",
  email: "",
  category: "",
  message: "",
  consent: false,
};

const fieldOrder = ["name", "email", "category", "message", "consent"] as const;

const inputClass =
  "mt-2 min-h-12 w-full rounded-xl border border-control bg-canvas px-4 py-3 aria-invalid:border-warn disabled:cursor-not-allowed disabled:opacity-60";

type Status = "idle" | "sending" | "sent" | "failed";

export function ContactForm({ enabled }: { enabled: boolean }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState("");
  const startedAt = useRef<number | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function update<K extends keyof ContactValues>(key: K, value: ContactValues[K]) {
    startedAt.current ??= Date.now();
    const next = { ...values, [key]: value };
    setValues(next);
    // Once a field has an error, clear or refresh it as the person types.
    if (errors[key]) setErrors({ ...errors, [key]: validateContact(next)[key] });
  }

  function showErrors(found: ContactErrors) {
    setErrors(found);
    const first = fieldOrder.find((key) => found[key]);
    if (first)
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled || status === "sending") return;
    const found = validateContact(values);
    if (Object.keys(found).length > 0) return showErrors(found);

    const website = new FormData(event.currentTarget).get("website");
    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website,
          elapsedMs: Date.now() - (startedAt.current ?? Date.now()),
        }),
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.ok === true) {
        setStatus("sent");
        setValues(empty);
        startedAt.current = null;
        return;
      }
      if (result?.errors) showErrors(result.errors);
      setFailure(result?.error ?? "We couldn't confirm that your message was delivered.");
    } catch {
      setFailure("We couldn't reach the server. Check your connection.");
    }
    setStatus("failed");
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-xl border border-success p-6">
        <p className="text-lg font-semibold">Your message was delivered.</p>
        <p className="mt-2 text-muted">
          If your question is urgent, call {businessConfig.phoneDisplay}.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-link mt-4 min-h-11 font-semibold"
        >
          Send another message
        </button>
      </div>
    );
  }

  const described = (key: keyof ContactValues, hint?: string) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby":
      [hint, errors[key] && `${key}-error`].filter(Boolean).join(" ") || undefined,
  });

  return (
    <form ref={formRef} onSubmit={submit} noValidate>
      {!enabled && (
        <p className="mb-6 rounded-xl border border-warn/60 bg-warn/10 p-4 leading-normal">
          <strong className="font-semibold">This form isn&apos;t available yet.</strong>{" "}
          Messages can&apos;t be sent from this page at the moment. Please call{" "}
          <span className="whitespace-nowrap">{businessConfig.phoneDisplay}</span>{" "}
          instead.
        </p>
      )}
      <fieldset disabled={!enabled || status === "sending"} className="min-w-0 space-y-5">
        <legend className="sr-only">Contact details and message</legend>
        <Field id="name" label="Full Name" error={errors.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            className={inputClass}
            {...described("name")}
          />
        </Field>
        <Field id="email" label="Email Address" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            className={inputClass}
            {...described("email")}
          />
        </Field>
        <Field id="category" label="General Inquiry Category" error={errors.category}>
          <select
            id="category"
            name="category"
            required
            value={values.category}
            onChange={(e) => update("category", e.target.value)}
            className={inputClass}
            {...described("category")}
          >
            <option value="">Choose a category</option>
            {inquiryCategories.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field id="message" label="Message" error={errors.message}>
          <p id="message-hint" className="mt-1 text-[0.9375rem] leading-normal text-muted">
            Leave out passwords, verification codes and card numbers.
          </p>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            className={inputClass}
            {...described("message", "message-hint")}
          />
        </Field>
        <div aria-hidden="true" className="absolute left-[-9999px]">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <div>
          <div className="flex gap-3">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              required
              checked={values.consent}
              onChange={(e) => update("consent", e.target.checked)}
              className="mt-0.5 size-6 shrink-0 accent-accent"
              {...described("consent")}
            />
            <label htmlFor="consent" className="leading-normal">
              I have read the{" "}
              <Link href="/privacy-policy" className="text-link">
                Privacy Policy
              </Link>{" "}
              and agree to my details being used to answer this message.
            </label>
          </div>
          <FieldError id="consent-error" message={errors.consent} />
        </div>
        <button
          type="submit"
          className="min-h-12 w-full rounded-xl border border-control bg-elevated px-6 font-semibold hover:border-ink disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </fieldset>
      <div role="alert">
        {status === "failed" && (
          <p className="mt-5 text-warn">
            {failure} You can try again or call{" "}
            {businessConfig.phoneDisplay}.
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {children}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-[0.9375rem] leading-normal text-warn">
      {message}
    </p>
  );
}
