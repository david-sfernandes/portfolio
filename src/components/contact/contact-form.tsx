"use client";
import { CheckCircle2Icon, CircleAlertIcon } from "lucide-react";
import { useActionState } from "react";
import { type ContactState, sendContact } from "@/app/[lang]/actions";
import { site } from "@/lib/site";
import type { Dictionary } from "@/types/types";
import { ButtonArrow, buttonClass } from "../ui/button";

const inputClass =
  "w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 outline-none transition-[border-color,box-shadow] duration-300 focus:border-accent focus:shadow-[0_0_0_4px_var(--glow)] aria-invalid:border-red-400/70";

export default function ContactForm({
  labels,
}: {
  labels: Dictionary["contact"]["form"];
}) {
  const [state, action, pending] = useActionState<ContactState, FormData>(
    sendContact,
    { status: "idle" },
  );
  const invalid = (field: "name" | "email" | "message") =>
    state.errors?.includes(field) ?? false;

  const fields = [
    { name: "name", type: "text", autoComplete: "name" },
    { name: "email", type: "email", autoComplete: "email" },
  ] as const;

  return (
    <form
      action={action}
      noValidate
      className="flex flex-col gap-5 self-start rounded-[1.5rem] border border-border bg-surface/60 p-5 backdrop-blur-xl md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className="flex flex-col gap-2">
            <label htmlFor={`contact-${field.name}`} className="text-sm">
              {labels[field.name]}
            </label>
            <input
              id={`contact-${field.name}`}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              required
              placeholder={labels[`${field.name}Placeholder`]}
              defaultValue={state.values?.[field.name]}
              aria-invalid={invalid(field.name) || undefined}
              aria-describedby={
                invalid(field.name) ? `contact-${field.name}-error` : undefined
              }
              className={inputClass}
            />
            {invalid(field.name) && (
              <p
                id={`contact-${field.name}-error`}
                className="text-xs text-red-300"
              >
                {labels.errors[field.name]}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="text-sm">
          {labels.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder={labels.messagePlaceholder}
          defaultValue={state.values?.message}
          aria-invalid={invalid("message") || undefined}
          aria-describedby={
            invalid("message") ? "contact-message-error" : undefined
          }
          className={`${inputClass} resize-none`}
        />
        {invalid("message") && (
          <p id="contact-message-error" className="text-xs text-red-300">
            {labels.errors.message}
          </p>
        )}
      </div>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className={buttonClass("accent", "self-start")}
      >
        {pending ? labels.sending : labels.submit}
        <ButtonArrow variant="accent" />
      </button>

      <div aria-live="polite" className="empty:hidden">
        {state.status === "success" && (
          <p className="flex items-start gap-2.5 rounded-xl border border-accent/30 bg-accent/10 p-3.5 text-sm text-foreground">
            <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-accent" />
            {labels.success}
          </p>
        )}
        {(state.status === "invalid" ||
          state.status === "unavailable" ||
          state.status === "error") && (
          <div className="flex items-start gap-2.5 rounded-xl border border-red-400/30 bg-red-400/10 p-3.5 text-sm">
            <CircleAlertIcon className="mt-0.5 size-4 shrink-0 text-red-300" />
            <p>
              {labels.errors[state.status]}
              {state.status !== "invalid" && (
                <>
                  {" "}
                  {labels.fallback}{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="font-medium text-accent-text underline underline-offset-4"
                  >
                    {site.email}
                  </a>
                </>
              )}
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
