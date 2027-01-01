"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { isStaticExport } from "@/config/paths";
import { sendEnquiry } from "./actions";
import { isSpam, notConnectedMessage, readEnquiry, validateEnquiry, type EnquiryState, type FieldName } from "./enquiry";

const initialState: EnquiryState = { status: "idle" };

/**
 * GitHub Pages has no server, so the static build checks the fields in the
 * browser and then says the form is not connected yet, instead of pretending
 * to send. Everywhere else the server action sends the enquiry.
 */
async function checkOnly(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  if (isSpam(formData)) return { status: "idle" };
  const values = readEnquiry(formData);
  return validateEnquiry(values) ?? { status: "error", message: notConnectedMessage(), values };
}

const submitEnquiry = isStaticExport ? checkOnly : sendEnquiry;

const fields: { name: FieldName; label: string; type: string; autoComplete: string; placeholder?: string }[] = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", placeholder: "Include the country code" },
];

const inputBase =
  "w-full rounded-xs border bg-white px-4 py-3.5 text-[16px] text-ink placeholder:text-slate/60 transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-gold-deep";

/** Remounting the form with a new key clears it, ready for another enquiry. */
export function ContactForm() {
  const [formKey, setFormKey] = useState(0);
  return <EnquiryForm key={formKey} onReset={() => setFormKey((k) => k + 1)} />;
}

function EnquiryForm({ onReset }: { onReset: () => void }) {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // After a failed submit, move focus to the first field that needs attention.
  useEffect(() => {
    if (state.status !== "error") return;
    const first = state.errors && (Object.keys(state.errors)[0] as FieldName | undefined);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    else resultRef.current?.focus();
  }, [state]);

  useEffect(() => {
    if (state.status === "success") resultRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="grid justify-items-start gap-5 border-t-2 border-gold bg-offwhite p-8 focus:outline-none md:p-10">
        <CircleCheck aria-hidden="true" className="size-9 text-gold-deep" strokeWidth={1.5} />
        <h2 className="text-[26px] font-semibold leading-tight">Enquiry sent</h2>
        <p className="max-w-[48ch] text-[16px] leading-relaxed text-slate">{state.message}</p>
        <button
          type="button"
          onClick={onReset}
          className="text-[15px] font-semibold text-navy underline decoration-gold-deep/50 underline-offset-[6px] hover:decoration-gold-deep"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const err = (name: FieldName) => state.errors?.[name];

  return (
    <form ref={formRef} action={formAction} noValidate className="grid gap-6" aria-describedby="form-note">
      {state.status === "error" && state.message && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="border-l-2 border-red-700 bg-red-50 px-4 py-3 text-[15px] text-red-900 focus:outline-none">
          {state.message}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={`grid gap-2 ${f.name === "name" ? "sm:col-span-2" : ""}`}>
            <label htmlFor={f.name} className="text-[14px] font-semibold text-navy">
              {f.label}
            </label>
            <input
              id={f.name}
              name={f.name}
              type={f.type}
              autoComplete={f.autoComplete}
              placeholder={f.placeholder}
              required
              defaultValue={state.values?.[f.name] ?? ""}
              aria-invalid={err(f.name) ? true : undefined}
              aria-describedby={err(f.name) ? `${f.name}-error` : undefined}
              className={`${inputBase} ${err(f.name) ? "border-red-700" : "border-line hover:border-navy/40"}`}
            />
            {err(f.name) && (
              <p id={`${f.name}-error`} className="text-[14px] text-red-800">
                {err(f.name)}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="grid gap-2">
        <label htmlFor="message" className="text-[14px] font-semibold text-navy">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="What do you need, how many, and where should it be delivered?"
          defaultValue={state.values?.message ?? ""}
          aria-invalid={err("message") ? true : undefined}
          aria-describedby={err("message") ? "message-error" : undefined}
          className={`${inputBase} min-h-40 resize-y ${err("message") ? "border-red-700" : "border-line hover:border-navy/40"}`}
        />
        {err("message") && (
          <p id="message-error" className="text-[14px] text-red-800">
            {err("message")}
          </p>
        )}
      </div>

      {/* Spam trap: hidden from people and screen readers, often filled in by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company_website">Leave this field empty</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" disabled={pending} className={buttonClass("gold", "min-w-44")}>
          {pending ? "Sending…" : "Send enquiry"}
          {!pending && <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" strokeWidth={2} />}
        </button>
        <p id="form-note" className="text-[14px] text-slate">
          All fields are required.
        </p>
      </div>
    </form>
  );
}
