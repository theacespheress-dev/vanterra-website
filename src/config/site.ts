/**
 * Site-wide configuration.
 *
 * PLACEHOLDERS: every value wrapped in [square brackets] must be replaced with
 * real company details before launch. Search the project for "[" in this file.
 * Do not publish invented registration numbers, addresses or certifications.
 */
export const site = {
  name: "VANTERRA",
  legalName: "Vanterra Global Sourcing Limited",
  tagline: "Sourcing Beyond Borders.",
  description:
    "Vanterra Global Sourcing Limited connects businesses with reliable manufacturers, suppliers and industrial equipment across global markets, with procurement managed from requirement to delivery.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.vanterraglobal.com",
  contact: {
    email: "[enquiries@vanterraglobal.com]",
    phone: "[+00 000 000 0000]",
    address: "[Registered office address]",
    hours: "[Business hours and time zone]",
  },
  company: {
    registration: "[Company registration number]",
    jurisdiction: "[Country of registration]",
  },
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Our Process", href: "/process" },
  { label: "Contact", href: "/contact" },
] as const;

export const quoteHref = "/contact#enquiry";

/** True when a config value is still an unfilled placeholder. */
export const isPlaceholder = (value: string) => value.startsWith("[") && value.endsWith("]");
