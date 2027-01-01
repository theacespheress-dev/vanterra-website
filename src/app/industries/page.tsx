import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { quoteHref, site } from "@/config/site";
import { industriesHero, industryDetails } from "@/content/industries";
import { FinalCta } from "@/components/home/Sections";
import { TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Industries",
  description: `${site.name} sources equipment, materials and supplies for construction, manufacturing, engineering, infrastructure, energy and industrial operations.`,
  alternates: { canonical: "/industries" },
  openGraph: { url: "/industries", title: `Industries | ${site.name}` },
};

type Industry = (typeof industryDetails)[number];

export default function IndustriesPage() {
  return (
    <>
      <IndustriesHero />
      {industryDetails.map((industry, i) => (
        <IndustrySection key={industry.slug} industry={industry} index={i} />
      ))}
      <OtherSectors />
      <FinalCta />
    </>
  );
}

/* ---------------- Hero with sector index ---------------- */
function IndustriesHero() {
  return (
    <section className="bg-navy-950 text-white" aria-labelledby="industries-hero-title">
      <Container className="grid gap-14 pb-20 pt-40 md:pb-24 md:pt-48">
        <div className="hero-in grid max-w-4xl gap-7">
          <p className="eyebrow text-gold">{industriesHero.eyebrow}</p>
          <h1
            id="industries-hero-title"
            className="text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.0] tracking-[-0.02em] text-white"
          >
            {industriesHero.title}
          </h1>
          <p className="max-w-[60ch] text-lg leading-relaxed text-navy-200 md:text-xl">{industriesHero.intro}</p>
        </div>
        <nav aria-label="Industries on this page">
          <ul className="reveal-stagger-content grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-3 lg:grid-cols-6">
            {industryDetails.map(({ slug, title, icon: Icon }) => (
              <li key={slug} className="bg-navy-950">
                <a
                  href={`#${slug}`}
                  className="group flex h-full flex-col gap-4 p-5 transition-colors sm:gap-6 sm:p-6 duration-300 hover:bg-navy-900 focus-visible:bg-navy-900"
                >
                  <Icon aria-hidden="true" className="size-7 text-gold" strokeWidth={1.4} />
                  <span className="text-[16px] font-medium leading-snug text-white group-hover:text-gold">{title}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}

/* ---------------- One industry ---------------- */
function IndustrySection({ industry, index }: { industry: Industry; index: number }) {
  const { slug, title, lede, body, sourcing, attention, relatedServices, image, alt, focus, icon: Icon } = industry;
  const headingId = `${slug}-title`;
  const number = String(index + 1).padStart(2, "0");
  return (
    <section id={slug} aria-labelledby={headingId} className={`scroll-mt-20 py-20 md:py-28 ${index % 2 ? "bg-offwhite" : ""}`}>
      <Container className="grid gap-12 md:gap-14">
        {/* Photo banner with the sector name */}
        <div className="reveal relative isolate aspect-[4/3] overflow-hidden bg-navy sm:aspect-[16/9] lg:aspect-[21/9]">
          <Image
            src={image}
            alt={alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1240px) 1176px, 100vw"
            className="-z-10 object-cover"
            style={focus ? { objectPosition: focus } : undefined}
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 sm:p-10">
            <div className="grid gap-3">
              <p className="eyebrow flex items-center gap-3 text-gold">
                <span>Industry {number}</span>
                <span className="blade-sep opacity-60" />
                <span>{String(industryDetails.length).padStart(2, "0")}</span>
              </p>
              <h2 id={headingId} className="text-[clamp(2rem,4.4vw,3.75rem)] font-semibold leading-[1.0] tracking-[-0.015em] text-white">
                {title}
              </h2>
            </div>
            <span aria-hidden="true" className="hidden size-16 shrink-0 items-center justify-center bg-gold text-navy sm:flex">
              <Icon className="size-7" strokeWidth={1.5} />
            </span>
          </div>
        </div>

        {/* Detail */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal grid content-start gap-5 lg:col-span-5">
            <p className="font-display text-[22px] font-medium leading-snug text-navy [font-stretch:108%]">{lede}</p>
            <p className="max-w-[60ch] text-[16.5px] leading-relaxed text-slate">{body}</p>
            <div className="pt-2">
              <TextLink href={quoteHref}>Discuss your {title.toLowerCase()} requirement</TextLink>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:gap-12">
            <div className="grid content-start gap-4 border-t-2 border-gold pt-6">
              <h3 className="eyebrow text-navy">What we source</h3>
              <ul className="reveal-stagger grid gap-3">
                {sourcing.map((item) => (
                  <li key={item} className="flex gap-3 text-[15.5px] leading-relaxed text-ink">
                    <span aria-hidden="true" className="blade-sep mt-[7px] shrink-0 text-gold-deep" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid content-start gap-4 border-t-2 border-navy pt-6">
              <h3 className="eyebrow text-navy">What we pay attention to</h3>
              <ul className="reveal-stagger grid gap-3">
                {attention.map((item) => (
                  <li key={item} className="flex gap-3 text-[15.5px] leading-relaxed text-ink">
                    <span aria-hidden="true" className="blade-sep mt-[7px] shrink-0 text-navy/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 sm:col-span-2">
              <h3 className="eyebrow text-slate">Related services</h3>
              <ul className="flex flex-wrap gap-2">
                {relatedServices.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services#${s.slug}`}
                      className="group inline-flex items-center gap-2 border border-line bg-white px-3.5 py-2 text-[14px] font-medium text-navy transition-colors hover:border-navy/40"
                    >
                      {s.title}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 text-navy/40 transition-all group-hover:-translate-y-px group-hover:translate-x-px group-hover:text-navy motion-reduce:transition-none"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Sector not listed ---------------- */
function OtherSectors() {
  return (
    <section className="border-t border-line py-16 md:py-20" aria-labelledby="other-sectors-title">
      <Container className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="grid max-w-2xl gap-3">
          <h2 id="other-sectors-title" className="text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-tight">
            Working in a sector not listed here?
          </h2>
          <p className="text-[16.5px] leading-relaxed text-slate">
            The same process applies to most industrial and commercial requirements. Tell us what you need and we will
            say plainly whether we can help.
          </p>
        </div>
        <div className="shrink-0">
          <TextLink href={quoteHref}>Tell us about your requirement</TextLink>
        </div>
      </Container>
    </section>
  );
}
