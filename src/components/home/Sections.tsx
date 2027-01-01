import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { quoteHref } from "@/config/site";
import { industries, processSteps, reasons, services } from "@/content/company";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import portAerial from "@/assets/images/port-aerial.jpg";
import earthworks from "@/assets/images/construction-earthworks.jpg";
import furnace from "@/assets/images/manufacturing-furnace.jpg";
import cranes from "@/assets/images/port-gantry-cranes.jpg";

/* ---------------- About ---------------- */
export function AboutIntro() {
  const principles = [
    ["Specification first", "Every search starts from a confirmed technical and commercial brief."],
    ["Verified suppliers", "Suppliers are checked before any order or payment is committed."],
    ["Managed to delivery", "One team follows the order from quotation to arrival on site."],
  ];
  return (
    <section className="py-24 md:py-32" aria-labelledby="about-title">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="reveal grid gap-10 lg:col-span-6">
          <SectionHeading
            id="about-title"
            eyebrow="About VANTERRA"
            title="One accountable partner between your requirement and the world’s suppliers."
          />
          <div className="grid max-w-[62ch] gap-5 text-lg leading-relaxed text-slate">
            <p>
              Vanterra Global Sourcing Limited helps businesses buy industrial equipment, materials and commercial goods
              from manufacturers and suppliers in international markets.
            </p>
            <p>
              We start with your specification, find and check suppliers who can meet it, and manage the purchase through
              to delivery, so your team deals with one partner instead of many.
            </p>
          </div>
          <ul className="grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
            {principles.map(([t, d]) => (
              <li key={t} className="grid content-start gap-2">
                <span className="font-display text-[17px] font-semibold text-navy [font-stretch:112%]">{t}</span>
                <span className="text-[15px] leading-relaxed text-slate">{d}</span>
              </li>
            ))}
          </ul>
          <div>
            <TextLink href="/about">More about VANTERRA</TextLink>
          </div>
        </div>
        <div className="reveal relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden bg-mist sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src={portAerial}
              alt="Aerial view of a container terminal with ship-to-shore cranes and stacked cargo"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-0 hidden bg-navy px-7 py-6 text-white sm:block lg:-left-10">
            <p className="eyebrow text-gold">From requirement to delivery</p>
            <p className="mt-2 max-w-[28ch] font-display text-xl font-medium leading-snug [font-stretch:112%]">
              Many supply routes. One dependable delivery.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Services ---------------- */
export function ServicesGrid() {
  return (
    <section className="bg-offwhite py-24 md:py-32" aria-labelledby="services-title">
      <Container className="grid gap-14">
        <div className="reveal flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="Our services"
            title="Sourcing and procurement, from first enquiry to final delivery."
          />
          <div className="shrink-0">
            <TextLink href="/services">All services</TextLink>
          </div>
        </div>
        <ul className="reveal-stagger-content grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ slug, title, summary, icon: Icon }) => (
            <li key={slug} className="bg-offwhite">
              <Link
                href={`/services#${slug}`}
                className="group relative flex h-full flex-col gap-6 p-8 transition-colors duration-300 hover:bg-white focus-visible:bg-white md:p-10"
              >
                <div className="flex items-start justify-between">
                  <Icon aria-hidden="true" className="size-8 text-gold-deep" strokeWidth={1.4} />
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 text-navy/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-navy motion-reduce:transition-none"
                  />
                </div>
                <div className="grid gap-3">
                  <h3 className="text-[22px] font-semibold leading-tight">{title}</h3>
                  <p className="text-[15.5px] leading-relaxed text-slate">{summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------------- Industries ---------------- */
export function IndustriesBand() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white md:py-32" aria-labelledby="industries-title">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="reveal grid content-start gap-10 lg:col-span-5">
          <SectionHeading
            id="industries-title"
            tone="light"
            eyebrow="Industries we serve"
            title="Supply for the sectors that build, make and power economies."
            intro="We understand the technical standards, lead times and site realities of heavy industry, and source with them in mind."
          />
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={earthworks}
              alt="Aerial view of a bulldozer moving gravel on an earthworks site"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <TextLink href="/industries" tone="light">
              Explore industries
            </TextLink>
          </div>
        </div>
        <ul className="reveal-stagger-content grid content-start gap-px self-start border border-white/10 bg-white/10 sm:grid-cols-2 lg:col-span-7">
          {industries.map(({ slug, title, summary, icon: Icon }) => (
            <li key={slug} className="bg-navy">
              <Link
                href={`/industries#${slug}`}
                className="group flex h-full flex-col gap-5 p-8 transition-colors duration-300 hover:bg-navy-800 focus-visible:bg-navy-800"
              >
                <Icon aria-hidden="true" className="size-7 text-gold" strokeWidth={1.4} />
                <div className="grid gap-2.5">
                  <h3 className="text-xl font-semibold text-white">{title}</h3>
                  <p className="text-[15px] leading-relaxed text-navy-200">{summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------------- Process ---------------- */
export function ProcessSteps() {
  return (
    <section className="py-24 md:py-32" aria-labelledby="process-title">
      <Container className="grid gap-16">
        <div className="reveal flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="process-title"
            eyebrow="Our sourcing process"
            title="A clear, five-stage process you can follow."
            intro="Every enquiry follows the same disciplined path, so you always know what happens next and who is responsible."
          />
          <div className="shrink-0">
            <TextLink href="/process">How we work</TextLink>
          </div>
        </div>
        <ol className="reveal-stagger relative grid gap-0 lg:grid-cols-5">
          {/* rail */}
          <span aria-hidden="true" className="absolute left-[19px] top-5 bottom-5 w-px bg-line lg:left-5 lg:right-5 lg:top-[19px] lg:bottom-auto lg:h-px lg:w-auto" />
          {processSteps.map((step, i) => {
            const last = i === processSteps.length - 1;
            return (
              <li key={step.title} className="relative grid grid-cols-[40px_1fr] gap-6 pb-10 last:pb-0 lg:grid-cols-1 lg:gap-7 lg:pb-0 lg:pr-8">
                <span
                  className={`relative z-10 flex size-10 items-center justify-center font-mono text-[13px] font-medium ${
                    last ? "bg-gold text-navy" : "border border-navy/25 bg-white text-navy"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="grid content-start gap-2.5">
                  <h3 className="text-[20px] font-semibold leading-snug">{step.title}</h3>
                  <p className="text-[15px] leading-relaxed text-slate">{step.summary}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

/* ---------------- Why ---------------- */
export function WhyChoose() {
  return (
    <section className="bg-offwhite py-24 md:py-32" aria-labelledby="why-title">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="grid content-start gap-10 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHeading
            id="why-title"
            eyebrow="Why choose VANTERRA"
            title="Procurement handled with the discipline your projects need."
          />
          <div className="relative hidden aspect-[5/4] overflow-hidden lg:block">
            <Image
              src={furnace}
              alt="Industrial furnace line in a manufacturing plant with an operator at the controls"
              fill
              placeholder="blur"
              sizes="480px"
              className="object-cover"
            />
          </div>
        </div>
        <ul className="reveal-stagger-content grid gap-px self-start border border-line bg-line sm:grid-cols-2 lg:col-span-7">
          {reasons.map((r) => (
            <li key={r.title} className="grid content-start gap-3 bg-offwhite p-8 md:p-10">
              <span aria-hidden="true" className="blade-sep h-6 w-[2px] text-gold-deep" />
              <h3 className="text-xl font-semibold">{r.title}</h3>
              <p className="text-[15.5px] leading-relaxed text-slate">{r.summary}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------------- CTA ---------------- */
export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 py-28 text-white md:py-36" aria-labelledby="cta-title">
      <Image src={cranes} alt="" fill placeholder="blur" sizes="100vw" className="-z-20 object-cover object-center" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy/[0.86]" />
      <Container className="reveal grid justify-items-start gap-8 md:justify-items-center md:text-center">
        <p className="eyebrow text-gold">Start an enquiry</p>
        <h2 id="cta-title" className="max-w-[16ch] text-[clamp(2.5rem,5.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.015em] text-white">
          Let’s Source Your Next Requirement.
        </h2>
        <p className="max-w-[56ch] text-lg leading-relaxed text-navy-200">
          Tell us what you need, the quantity and where it must be delivered. We will review your requirement and reply
          with the next steps.
        </p>
        <ButtonLink href={quoteHref}>Request a Quote</ButtonLink>
      </Container>
    </section>
  );
}
