import Image from "next/image";
import { quoteHref } from "@/config/site";
import { sectorsLine } from "@/content/company";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import heroImg from "@/assets/images/hero-excavators-dusk.jpg";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[min(100svh,920px)] flex-col overflow-hidden bg-navy-950" aria-labelledby="hero-title">
      <Image
        src={heroImg}
        alt="Excavators silhouetted against the evening sky on a construction site"
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-[62%_60%]"
      />
      {/* Navy grade: strong on the text side, lighter over the machinery */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(11,24,38,0.94)_0%,rgba(20,40,61,0.82)_42%,rgba(20,40,61,0.35)_100%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-navy-950/90 to-transparent" />

      <Container className="flex flex-1 flex-col justify-center pb-16 pt-36 md:pt-40">
        <div className="hero-in grid max-w-[820px] gap-7">
          <p className="eyebrow flex flex-wrap items-center gap-3 text-gold">
            Global sourcing <span className="blade-sep opacity-60" /> Procurement <span className="blade-sep opacity-60" /> Industrial supply
          </p>
          <h1 id="hero-title" className="text-[clamp(3rem,8.2vw,6.5rem)] font-semibold leading-[0.96] tracking-[-0.02em] text-white">
            Sourcing Beyond Borders.
          </h1>
          <p className="max-w-[54ch] text-lg leading-relaxed text-navy-200 md:text-xl">
            Connecting businesses to global suppliers, industrial equipment and procurement solutions through reliable
            sourcing and strategic supply partnerships.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <ButtonLink href={quoteHref}>Request a Quote</ButtonLink>
            <ButtonLink href="/services" variant="outline-light" arrow={false}>
              Explore Our Services
            </ButtonLink>
          </div>
        </div>
      </Container>

      <div className="hidden border-t border-white/12 bg-navy-950/40 backdrop-blur-[2px] md:block">
        <Container>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 py-5 font-mono text-[12px] uppercase tracking-[0.1em] text-navy-200" aria-label="What we source">
            {sectorsLine.map((s, i) => (
              <li key={s} className="flex items-center gap-5">
                {i > 0 && <span aria-hidden="true" className="blade-sep text-gold/70" />}
                {s}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
