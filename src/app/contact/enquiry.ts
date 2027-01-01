/**
 * Contact form rules shared by the server action (actions.ts) and the static
 * GitHub Pages build (ContactForm.tsx), so both check fields the same way.
 */
import { site } from "@/config/site";

export type FieldName = "name" | "email" | "phone" | "message";
export type EnquiryValues = Record<FieldName, string>;

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<FieldName, string>>;
  values?: Partial<EnquiryValues>;
};

const LIMITS: Record<FieldName, number> = { name: 120, email: 200, phone: 40, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{6,}$/;

const text = (formData: FormData, key: FieldName) => String(formData.get(key) ?? "").trim().slice(0, LIMITS[key]);

/** Reads the fields from the submitted form, trimmed and length-limited. */
export function readEnquiry(formData: FormData): EnquiryValues {
  return { name: text(formData, "name"), email: text(formData, "email"), phone: text(formData, "phone"), message: text(formData, "message") };
}

/** True when the hidden spam-trap field was filled in, as bots tend to do. */
export const isSpam = (formData: FormData) => String(formData.get("company_website") ?? "") !== "";

/** Returns an error state when any field is invalid, or null when all are valid. */
export function validateEnquiry(values: EnquiryValues): EnquiryState | null {
  const errors: EnquiryState["errors"] = {};
  if (!values.name) errors.name = "Please enter your name.";
  if (!values.email) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(values.email)) errors.email = "Please enter a valid email address, like name@company.com.";
  if (!values.phone) errors.phone = "Please enter your phone number.";
  else if (!PHONE_RE.test(values.phone)) errors.phone = "Please enter a valid phone number, including the country code.";
  if (!values.message) errors.message = "Please tell us what you need.";
  else if (values.message.length < 10) errors.message = "Please add a little more detail about what you need.";
  return Object.keys(errors).length > 0 ? { status: "error", message: "Please check the highlighted fields.", errors, values } : null;
}

export function unavailableMessage() {
  return `Sorry, your enquiry could not be sent just now. Please try again, or email us directly at ${site.contact.email}.`;
}

/** The message shown on the static GitHub Pages build, where the form has no server to send through. */
export function notConnectedMessage() {
  return `This form is not connected yet, so your message has not been sent. Please email us directly at ${site.contact.email}.`;
}
