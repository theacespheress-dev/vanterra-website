import Link from "next/link";
import { mainNav, quoteHref, site } from "@/config/site";
import { services } from "@/content/company";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-950 text-navy-200" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <Container className="grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="grid content-start gap-6 md:col-span-4">
          <Logo className="h-[28px] w-auto" />
          <p className="max-w-[38ch] text-[15px] leading-relaxed">
            {site.legalName} is an international sourcing and procurement company connecting businesses with
            manufacturers, suppliers and industrial equipment across global markets.
          </p>
          <p className="font-display text-lg font-medium text-gold [font-stretch:112%]">{site.tagline}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <p className="eyebrow mb-5 text-white">Company</p>
          <ul className="grid gap-3 text-[15px]">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="eyebrow mb-5 text-white">Services</p>
          <ul className="grid gap-3 text-[15px]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="transition-colors hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow mb-5 text-white">Contact</p>
          <address className="grid gap-3 text-[15px] not-italic">
            <span>{site.contact.address}</span>
            <span>{site.contact.phone}</span>
            <span>{site.contact.email}</span>
            <Link href={quoteHref} className="mt-2 font-semibold text-gold transition-colors hover:text-gold-soft">
              Request a Quote →
            </Link>
          </address>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-[13px] text-navy-200/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p>
            Registered in {site.company.jurisdiction} · Company no. {site.company.registration}
          </p>
        </Container>
      </div>
    </footer>
  );
}
