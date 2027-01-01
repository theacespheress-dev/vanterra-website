import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Variant = "gold" | "navy" | "outline-light" | "outline-dark";

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-xs px-6 py-3.5 text-[15px] font-semibold tracking-[0.01em] transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";
const variants: Record<Variant, string> = {
  gold: "bg-gold text-navy hover:bg-gold-soft",
  navy: "bg-navy text-white hover:bg-navy-800",
  "outline-light": "border border-white/45 text-white hover:border-white hover:bg-white/5",
  "outline-dark": "border border-navy/35 text-navy hover:border-navy hover:bg-navy/[0.03]",
};

export const buttonClass = (variant: Variant = "gold", className = "") => `${base} ${variants[variant]} ${className}`;

function Arrow() {
  return (
    <ArrowRight
      aria-hidden="true"
      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
      strokeWidth={2}
    />
  );
}

export function ButtonLink({
  href,
  children,
  variant = "gold",
  arrow = true,
  className = "",
  ...rest
}: { href: string; children: ReactNode; variant?: Variant; arrow?: boolean; className?: string } & Omit<
  ComponentProps<typeof Link>,
  "href" | "className"
>) {
  return (
    <Link href={href} className={buttonClass(variant, className)} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function TextLink({ href, children, tone = "dark" }: { href: string; children: ReactNode; tone?: "dark" | "light" }) {
  const color = tone === "dark" ? "text-navy decoration-gold-deep/50 hover:decoration-gold-deep" : "text-white decoration-gold/60 hover:decoration-gold";
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-[15px] font-semibold underline decoration-1 underline-offset-[6px] transition-colors ${color}`}
    >
      {children}
      <Arrow />
    </Link>
  );
}
