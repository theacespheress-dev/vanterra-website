"use server";

import { isSpam, readEnquiry, unavailableMessage, validateEnquiry, type EnquiryState } from "./enquiry";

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
  // Spam trap: report success so bots learn nothing.
  if (isSpam(formData)) return { status: "success", message: "Thank you. Your enquiry has been sent." };

  const values = readEnquiry(formData);
  const invalid = validateEnquiry(values);
  if (invalid) return invalid;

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
