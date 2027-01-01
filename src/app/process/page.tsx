import type { Metadata } from "next";
import Image from "next/image";
import { Check, Plus } from "lucide-react";
import { quoteHref, site } from "@/config/site";
import { enquiryChecklist, faqs, processHero, processStages } from "@/content/process";
import { FinalCta } from "@/components/home/Sections";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import inspection from "@/assets/images/materials-inspection.jpg";

export const metadata: Metadata = {
  title: "Our Process",
  description: `How ${site.name} works: five clear stages from understanding your requirement to delivery on site, with defined outputs at every step.`,
  alternates: { canonical: "/process" },
  openGraph: { url: "/process", title: `Our Process | ${site.name}` },
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function ProcessPage() {
  return (
    <>
      <ProcessHero />
      <Stages />
      <EnquiryChecklist />
      <Faq />
      <FinalCta />
    </>
  );
}

/* ---------------- Hero with stage overview ---------------- */
function ProcessHero() {
  return (
    <section className="bg-navy-950 text-white" aria-labelledby="process-hero-title">
      <Container className="grid gap-16 pb-20 pt-40 md:pb-24 md:pt-48">
        <div className="hero-in grid max-w-4xl gap-7">
          <p className="eyebrow text-gold">{processHero.eyebrow}</p>
          <h1 id="process-hero-title" className="text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.0] tracking-[-0.02em] text-white">
            {processHero.title}
          </h1>
          <p className="max-w-[60ch] text-lg leading-relaxed text-navy-200 md:text-xl">{processHero.intro}</p>
        </div>
        <nav aria-label="Stages on this page" className="relative">
          <span aria-hidden="true" className="absolute left-5 right-5 top-5 hidden h-px bg-white/15 lg:block" />
          <ol className="reveal-stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {processStages.map((s, i) => (
              <li key={s.slug}>
                <a href={`#${s.slug}`} className="group flex items-center gap-4 lg:grid lg:gap-5">
                  <span
                    className={`relative z-10 flex size-10 shrink-0 items-center justify-center font-mono text-[13px] font-medium transition-colors ${
                      i === processStages.length - 1
                        ? "bg-gold text-navy"
                        : "border border-white/30 bg-navy-950 text-white group-hover:border-gold group-hover:text-gold"
                    }`}
                  >
                    {pad(i + 1)}
                  </span>
                  <span className="text-[16px] font-medium leading-snug text-white transition-colors group-hover:text-gold lg:pr-4">
                    {s.title}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Container>
    </section>
  );
}

/* ---------------- The five stages ---------------- */
function Stages() {
  return (
    <section className="py-24 md:py-32" aria-label="The five stages in detail">
      <Container>
        <ol className="relative">
          {/* rail */}
          <span aria-hidden="true" className="absolute bottom-0 left-[27px] top-0 w-px bg-line md:left-[35px]" />
          {processStages.map((s, i) => {
            const last = i === processStages.length - 1;
            return (
              <li key={s.slug} id={s.slug} className="relative scroll-mt-24 pb-20 last:pb-0 md:pb-28">
                <div className="grid grid-cols-[56px_1fr] gap-4 sm:gap-6 md:grid-cols-[72px_1fr] md:gap-10 lg:gap-14">
                  <span
                    className={`relative z-10 flex size-14 items-center justify-center font-mono text-[15px] font-medium md:size-[72px] md:text-[17px] ${
                      last ? "bg-gold text-navy" : "bg-navy text-white"
                    }`}
                  >
                    {pad(i + 1)}
                  </span>

                  <div className="grid gap-10 pt-1 md:pt-3">
                    <div className="reveal grid gap-5 lg:grid-cols-12 lg:gap-14">
                      <div className="grid content-start gap-4 lg:col-span-5">
                        <p className="eyebrow text-gold-deep">Stage {pad(i + 1)}</p>
                        <h2 className="text-[clamp(1.875rem,3.2vw,2.625rem)] font-semibold leading-[1.08] tracking-[-0.01em]">{s.title}</h2>
                        <p className="font-display text-xl font-medium leading-snug text-navy [font-stretch:108%]">{s.summary}</p>
                      </div>
                      <p className="max-w-[62ch] text-[16.5px] leading-relaxed text-slate lg:col-span-7 lg:pt-10">{s.body}</p>
                    </div>

                    <div className="reveal-stagger-content grid gap-px border border-line bg-line lg:grid-cols-3">
                      <div className="bg-white p-6 md:p-8">
                        <h3 className="eyebrow mb-5 text-navy">What we do</h3>
                        <ul className="grid gap-3">
                          {s.weDo.map((item) => (
                            <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                              <Check aria-hidden="true" className="mt-[3px] size-4 shrink-0 text-gold-deep" strokeWidth={2.25} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-navy p-6 text-white md:p-8">
                        <h3 className="eyebrow mb-5 text-gold">What you receive</h3>
                        <p className="font-display text-[19px] font-medium leading-snug text-white [font-stretch:108%]">{s.youReceive}</p>
                      </div>
                      <div className="bg-offwhite p-6 md:p-8">
                        <h3 className="eyebrow mb-5 text-navy">What we need from you</h3>
                        <p className="text-[15.5px] leading-relaxed text-ink">{s.weNeed}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

/* ---------------- What to include ---------------- */
function EnquiryChecklist() {
  return (
    <section className="bg-offwhite py-24 md:py-32" aria-labelledby="checklist-title">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="grid content-start gap-10 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHeading id="checklist-title" eyebrow={enquiryChecklist.eyebrow} title={enquiryChecklist.title} intro={enquiryChecklist.intro} />
          <div className="reveal relative hidden aspect-[5/4] overflow-hidden lg:block">
            <Image
              src={inspection}
              alt="Two warehouse staff in high-visibility clothing inspecting aluminium profiles on trestles"
              fill
              placeholder="blur"
              sizes="480px"
              className="object-cover"
            />
          </div>
          <div>
            <ButtonLink href={quoteHref}>Start your enquiry</ButtonLink>
          </div>
        </div>
        <ol className="reveal-stagger grid self-start border-t border-line lg:col-span-7">
          {enquiryChecklist.items.map((item, i) => (
            <li key={item.title} className="grid grid-cols-[48px_1fr] gap-5 border-b border-line py-8 md:grid-cols-[64px_1fr] md:py-10">
              <span className="font-mono text-[13px] font-medium text-gold-deep">{pad(i + 1)}</span>
              <div className="grid gap-2.5">
                <h3 className="text-[22px] font-semibold leading-tight">{item.title}</h3>
                <p className="max-w-[56ch] text-[15.5px] leading-relaxed text-slate">{item.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
function Faq() {
  return (
    <section className="py-24 md:py-32" aria-labelledby="faq-title">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="reveal lg:col-span-4">
          <SectionHeading id="faq-title" eyebrow="Questions" title="Common questions about how we work." />
        </div>
        <div className="reveal-stagger grid self-start border-t border-line lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="faq group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left font-display text-[19px] font-semibold text-navy [font-stretch:108%] marker:hidden md:text-[21px] [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center border border-line text-navy transition-[transform,background-color,border-color] duration-300 group-open:rotate-45 group-open:border-navy group-open:bg-navy group-open:text-white motion-reduce:transition-none"
                >
                  <Plus className="size-4" strokeWidth={2} />
                </span>
              </summary>
              <p className="max-w-[64ch] pb-7 pr-14 text-[16px] leading-relaxed text-slate">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
