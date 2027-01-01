import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownRight, Check } from "lucide-react";
import { quoteHref, site } from "@/config/site";
import { serviceDetails, servicesHero } from "@/content/services";
import { FinalCta } from "@/components/home/Sections";
import { TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Services",
  description: `Global sourcing, industrial and commercial procurement, heavy machinery, supplier verification and supply coordination from ${site.legalName}.`,
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: `Services | ${site.name}` },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      {serviceDetails.map((service, i) => (
        <ServiceRow key={service.slug} service={service} index={i} />
      ))}
      <FinalCta />
    </>
  );
}

/* ---------------- Hero with service index ---------------- */
function ServicesHero() {
  return (
    <section className="bg-navy-950 text-white" aria-labelledby="services-hero-title">
      <Container className="grid gap-16 pb-20 pt-40 md:pb-24 md:pt-48 lg:grid-cols-12 lg:gap-16">
        <div className="hero-in grid content-start gap-7 lg:col-span-7">
          <p className="eyebrow text-gold">{servicesHero.eyebrow}</p>
          <h1
            id="services-hero-title"
            className="max-w-[18ch] text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.0] tracking-[-0.02em] text-white"
          >
            {servicesHero.title}
          </h1>
          <p className="max-w-[56ch] text-lg leading-relaxed text-navy-200 md:text-xl">{servicesHero.intro}</p>
        </div>
        <nav aria-label="Services on this page" className="hero-in self-end lg:col-span-5">
          <ol className="reveal-stagger border-t border-white/15">
            {serviceDetails.map((s, i) => (
              <li key={s.slug} className="border-b border-white/15">
                <a
                  href={`#${s.slug}`}
                  className="group flex items-center gap-5 py-4 text-[17px] font-medium text-white transition-colors hover:text-gold focus-visible:text-gold"
                >
                  <span className="font-mono text-[12px] text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1">{s.title}</span>
                  <ArrowDownRight
                    aria-hidden="true"
                    className="size-4 text-white/40 transition-all group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-gold motion-reduce:transition-none"
                  />
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Container>
    </section>
  );
}

/* ---------------- One service ---------------- */
function ServiceRow({ service, index }: { service: (typeof serviceDetails)[number]; index: number }) {
  const { slug, title, lede, body, includes, examples, image, alt, icon: Icon } = service;
  const flip = index % 2 === 1;
  const tinted = index % 2 === 1;
  const headingId = `${slug}-title`;
  return (
    <section id={slug} aria-labelledby={headingId} className={`scroll-mt-20 py-20 md:py-28 ${tinted ? "bg-offwhite" : ""}`}>
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className={`reveal relative lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
          <div className="relative aspect-[4/3] overflow-hidden bg-mist">
            <Image src={image} alt={alt} fill placeholder="blur" sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
          </div>
          <span
            aria-hidden="true"
            className={`absolute -bottom-5 flex size-14 items-center justify-center bg-navy text-gold ${flip ? "right-6 lg:-right-5" : "left-6 lg:-left-5"}`}
          >
            <Icon className="size-6" strokeWidth={1.5} />
          </span>
        </div>

        <div className={`reveal grid content-start gap-7 lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
          <div className="grid gap-4">
            <p className="eyebrow flex items-center gap-3 text-gold-deep">
              <span>Service {String(index + 1).padStart(2, "0")}</span>
              <span className="blade-sep opacity-60" />
              <span>{String(serviceDetails.length).padStart(2, "0")}</span>
            </p>
            <h2 id={headingId} className="text-[clamp(1.875rem,3.2vw,2.625rem)] font-semibold leading-[1.08] tracking-[-0.01em]">
              {title}
            </h2>
            <p className="font-display text-xl font-medium leading-snug text-navy [font-stretch:108%]">{lede}</p>
          </div>
          <p className="max-w-[60ch] text-[16.5px] leading-relaxed text-slate">{body}</p>

          <div className="grid gap-4 border-t border-line pt-7">
            <h3 className="eyebrow text-navy">What’s included</h3>
            <ul className="reveal-stagger grid gap-3 sm:grid-cols-2 sm:gap-x-8">
              {includes.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                  <Check aria-hidden="true" className="mt-[3px] size-4 shrink-0 text-gold-deep" strokeWidth={2.25} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3">
            <h3 className="sr-only">Typical requests</h3>
            <ul className="reveal-stagger flex flex-wrap gap-2">
              {examples.map((e) => (
                <li key={e} className="border border-line bg-white px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.08em] text-slate">
                  {e}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <TextLink href={quoteHref}>Enquire about {title.toLowerCase()}</TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
