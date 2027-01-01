import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "dark",
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  id?: string;
}) {
  const light = tone === "light";
  return (
    <div className="grid max-w-3xl gap-5">
      <p className={`eyebrow ${light ? "text-gold" : "text-gold-deep"}`}>{eyebrow}</p>
      <h2 id={id} className={`text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.01em] ${light ? "text-white" : ""}`}>
        {title}
      </h2>
      {intro && <p className={`max-w-[62ch] text-lg leading-relaxed ${light ? "text-navy-200" : "text-slate"}`}>{intro}</p>}
    </div>
  );
}
