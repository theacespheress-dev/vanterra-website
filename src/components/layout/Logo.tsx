import Image from "next/image";
import Link from "next/link";
import { asset } from "@/config/paths";

/** The approved VANTERRA horizontal logo (vector SVG). Artboard 988.29 × 152. */
export function Logo({ variant = "reversed", className = "h-[30px] w-auto", priority = false }: {
  variant?: "reversed" | "primary";
  className?: string;
  priority?: boolean;
}) {
  return (
    <Link href="/" aria-label="VANTERRA home" className="inline-flex shrink-0 items-center">
      <Image
        src={asset(variant === "reversed" ? "/brand/vanterra-reversed.svg" : "/brand/vanterra-primary.svg")}
        alt=""
        width={988}
        height={152}
        className={className}
        priority={priority}
        unoptimized
      />
    </Link>
  );
}
