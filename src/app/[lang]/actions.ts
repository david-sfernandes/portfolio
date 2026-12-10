"use server";
import { Resend } from "resend";
import { site } from "@/lib/site";

type Field = "name" | "email" | "message";

export type ContactState = {
  status: "idle" | "success" | "invalid" | "unavailable" | "error";
  /** Fields that failed validation */
  errors?: Field[];
  /** Echoed back so the form can be refilled after an error */
  values?: Record<Field, string>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real users never see this field, bots usually fill it
  if (String(formData.get("company") ?? "")) return { status: "success" };

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  const errors: Field[] = [];
  if (values.name.length < 2 || values.name.length > 100) errors.push("name");
  if (!EMAIL_RE.test(values.email) || values.email.length > 200)
    errors.push("email");
  if (values.message.length < 10 || values.message.length > 5000)
    errors.push("message");
  if (errors.length) return { status: "invalid", errors, values };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { status: "unavailable", values };

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from:
        process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL ?? site.email,
      replyTo: values.email,
      subject: `Portfolio — nova mensagem de ${values.name}`,
      text: `Nome: ${values.name}\nE-mail: ${values.email}\n\n${values.message}`,
    });
    if (error) {
      console.error("[contact] Resend error:", error);
      return { status: "error", values };
    }
    return { status: "success" };
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return { status: "error", values };
  }
}
