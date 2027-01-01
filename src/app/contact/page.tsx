import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { isPlaceholder, site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.legalName}. Send us your sourcing or procurement requirement and we will reply with the next steps.`,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: `Contact | ${site.name}` },
};

/** Lets a long address wrap after the @ instead of mid-word. */
function EmailText({ email }: { email: string }) {
  const at = email.indexOf("@");
  if (at < 0) return <>{email}</>;
  return (
    <>
      {email.slice(0, at + 1)}
      <wbr />
      {email.slice(at + 1)}
    </>
  );
}

export default function ContactPage() {
  const { email } = site.contact;
  return (
    <>
      <section className="bg-navy-950 text-white" aria-labelledby="contact-title">
        <Container className="hero-in grid max-w-[1240px] gap-6 pb-16 pt-40 md:pb-20 md:pt-48">
          <p className="eyebrow text-gold">Contact</p>
          <h1 id="contact-title" className="max-w-[16ch] text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[1.0] tracking-[-0.02em] text-white">
            Let’s talk about your requirement.
          </h1>
          <p className="max-w-[56ch] text-lg leading-relaxed text-navy-200 md:text-xl">
            Send us a message and our team will reply with the next steps.
          </p>
        </Container>
      </section>

      <section id="enquiry" className="scroll-mt-20 py-20 md:py-28" aria-label="Send an enquiry">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <aside className="reveal grid content-start gap-6 lg:col-span-4" aria-labelledby="email-us-title">
            <div className="grid gap-5 border-t-2 border-gold bg-offwhite p-8">
              <Mail aria-hidden="true" className="size-7 text-gold-deep" strokeWidth={1.5} />
              <div className="grid gap-2">
                <h2 id="email-us-title" className="eyebrow text-navy">
                  Email us
                </h2>
                {isPlaceholder(email) ? (
                  <p className="font-display text-[20px] font-semibold text-navy [font-stretch:108%]">
                    <EmailText email={email} />
                  </p>
                ) : (
                  <a
                    href={`mailto:${email}`}
                    className="font-display text-[20px] font-semibold text-navy underline decoration-gold-deep/40 underline-offset-[6px] [font-stretch:108%] hover:decoration-gold-deep"
                  >
                    <EmailText email={email} />
                  </a>
                )}
              </div>
              <p className="text-[15px] leading-relaxed text-slate">
                Prefer email? Write to us directly, and attach any specifications or drawings.
              </p>
            </div>
          </aside>

          <div className="reveal lg:col-span-8">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
