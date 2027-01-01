import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/config/site";
import { industries, services } from "@/content/company";
import { aboutHero, commitments, mission, story, values } from "@/content/about";
import { FinalCta } from "@/components/home/Sections";
import { TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import steelPlant from "@/assets/images/steel-plant-ladle.jpg";
import portAerial from "@/assets/images/port-aerial.jpg";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.legalName} finds, verifies and manages suppliers of industrial equipment, materials and commercial goods for businesses buying internationally.`,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: `About ${site.name}` },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Story />
      <MissionValues />
      <HowWeWork />
      <FinalCta />
    </>
  );
}

/* ---------------- Hero ---------------- */
function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white" aria-labelledby="about-hero-title">
      <Image
        src={steelPlant}
        alt=""
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(11,24,38,0.95)_0%,rgba(20,40,61,0.86)_50%,rgba(20,40,61,0.55)_100%)]" />
      <Container className="hero-in grid max-w-[1240px] gap-7 pb-24 pt-40 md:pb-32 md:pt-48">
        <p className="eyebrow text-gold">{aboutHero.eyebrow}</p>
        <h1
          id="about-hero-title"
          className="max-w-[20ch] text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.0] tracking-[-0.02em] text-white"
        >
          {aboutHero.title}
        </h1>
        <p className="max-w-[58ch] text-lg leading-relaxed text-navy-200 md:text-xl">{aboutHero.intro}</p>
      </Container>
    </section>
  );
}

/* ---------------- Who we are ---------------- */
function Story() {
  const facts: [string, string][] = [
    ["Registered name", site.legalName],
    ["Registered in", site.company.jurisdiction],
    ["Company number", site.company.registration],
    ["What we do", `${services.length} sourcing and procurement services`],
    ["Who we serve", `${industries.length} industrial sectors`],
  ];
  return (
    <section className="py-24 md:py-32" aria-labelledby="story-title">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="reveal grid content-start gap-10 lg:col-span-7">
          <SectionHeading id="story-title" eyebrow={story.eyebrow} title={story.title} />
          <div className="grid max-w-[62ch] gap-5 text-lg leading-relaxed text-slate">
            {story.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
        <aside className="reveal self-start border-t-2 border-gold bg-offwhite p-8 md:p-10 lg:col-span-5 lg:mt-24" aria-labelledby="facts-title">
          <h3 id="facts-title" className="eyebrow text-gold-deep">
            Company at a glance
          </h3>
          <dl className="mt-6 grid divide-y divide-line">
            {facts.map(([label, value]) => (
              <div key={label} className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[150px_1fr] sm:gap-6">
                <dt className="text-[14px] text-slate">{label}</dt>
                <dd className="font-display text-[17px] font-semibold text-navy [font-stretch:108%]">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </Container>
    </section>
  );
}

/* ---------------- Mission and values ---------------- */
function MissionValues() {
  return (
    <section className="bg-navy py-24 text-white md:py-32" aria-labelledby="mission-title">
      <Container className="grid gap-20">
        <div className="reveal grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="grid content-start gap-5 lg:col-span-8">
            <p className="eyebrow text-gold">{mission.eyebrow}</p>
            <h2
              id="mission-title"
              className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-[1.18] tracking-[-0.01em] text-white"
            >
              {mission.statement}
            </h2>
          </div>
          <div className="grid content-end gap-4 border-l border-gold/40 pl-6 lg:col-span-4">
            <p className="eyebrow text-gold">Our vision</p>
            <p className="text-lg leading-relaxed text-navy-200">{mission.vision}</p>
          </div>
        </div>

        <div className="grid gap-10">
          <p className="eyebrow text-gold">What we stand for</p>
          <ul className="reveal-stagger-content grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <li key={v.title} className="grid content-start gap-4 bg-navy p-8">
                <span className="font-mono text-[13px] text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-semibold text-white">{v.title}</h3>
                <p className="text-[15px] leading-relaxed text-navy-200">{v.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* ---------------- How we work ---------------- */
function HowWeWork() {
  return (
    <section className="bg-offwhite py-24 md:py-32" aria-labelledby="how-title">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="grid content-start gap-10 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHeading
            id="how-title"
            eyebrow="How we work"
            title="What you can expect on every order."
            intro="Whether you need one machine or a recurring supply of parts, the same standards apply."
          />
          <div className="relative hidden aspect-[5/4] overflow-hidden lg:block">
            <Image
              src={portAerial}
              alt="Aerial view of a container terminal with ship-to-shore cranes and stacked cargo"
              fill
              placeholder="blur"
              sizes="480px"
              className="object-cover"
            />
          </div>
          <div>
            <TextLink href="/process">See our five-stage process</TextLink>
          </div>
        </div>
        <ol className="grid self-start border-t border-line lg:col-span-7">
          {commitments.map((c, i) => (
            <li key={c.title} className="reveal grid grid-cols-[48px_1fr] gap-5 border-b border-line py-8 md:grid-cols-[64px_1fr] md:py-10">
              <span className="font-mono text-[13px] font-medium text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
              <div className="grid gap-2.5">
                <h3 className="text-[22px] font-semibold leading-tight">{c.title}</h3>
                <p className="max-w-[56ch] text-[15.5px] leading-relaxed text-slate">{c.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
