"use server";

import { site } from "@/config/site";

export type FieldName = "name" | "email" | "phone" | "message";

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<FieldName, string>>;
  values?: Partial<Record<FieldName, string>>;
};

const LIMITS: Record<FieldName, number> = { name: 120, email: 200, phone: 40, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{6,}$/;

const text = (formData: FormData, key: FieldName) => String(formData.get(key) ?? "").trim().slice(0, LIMITS[key]);

/**
 * Validates the contact form and emails the enquiry.
 *
 * Sending uses the Resend HTTP API (https://resend.com) and needs three
 * environment variables, see .env.example:
 *   RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL
 * Without them, development prints the enquiry to the terminal, and
 * production tells the visitor to email the company instead.
 */
export async function sendEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const values = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    phone: text(formData, "phone"),
    message: text(formData, "message"),
  };

  // Spam trap: a hidden field that people never fill in.
  if (String(formData.get("company_website") ?? "") !== "") {
    return { status: "success", message: "Thank you. Your enquiry has been sent." };
  }

  const errors: EnquiryState["errors"] = {};
  if (!values.name) errors.name = "Please enter your name.";
  if (!values.email) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(values.email)) errors.email = "Please enter a valid email address, like name@company.com.";
  if (!values.phone) errors.phone = "Please enter your phone number.";
  else if (!PHONE_RE.test(values.phone)) errors.phone = "Please enter a valid phone number, including the country code.";
  if (!values.message) errors.message = "Please tell us what you need.";
  else if (values.message.length < 10) errors.message = "Please add a little more detail about what you need.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", errors, values };
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  const subject = `Website enquiry from ${values.name}`;
  const body = [`Name: ${values.name}`, `Email: ${values.email}`, `Phone: ${values.phone}`, "", values.message].join("\n");

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`\n[contact form] Email sending is not configured, so this enquiry was not sent.\n${subject}\n${body}\n`);
      return { status: "success", message: "Thank you. Your enquiry has been received. (Development: printed to the terminal, not emailed.)" };
    }
    console.error("[contact form] RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is not set; enquiry not sent.");
    return { status: "error", message: unavailableMessage(), values };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: values.email,
        subject,
        text: body,
      }),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error(`[contact form] Resend returned ${res.status}: ${await res.text()}`);
      return { status: "error", message: unavailableMessage(), values };
    }
  } catch (err) {
    console.error("[contact form] Could not reach the email service:", err);
    return { status: "error", message: unavailableMessage(), values };
  }

  return { status: "success", message: "Thank you. Your enquiry has been sent, and we will reply as soon as we can." };
}

function unavailableMessage() {
  return `Sorry, your enquiry could not be sent just now. Please try again, or email us directly at ${site.contact.email}.`;
}
