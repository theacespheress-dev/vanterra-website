"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = ".reveal, .reveal-stagger, .reveal-stagger-content";

/**
 * Marks `.reveal`, `.reveal-stagger` and `.reveal-stagger-content` elements with
 * `data-revealed` as they enter the viewport, once each (globals.css animates
 * them). A data attribute is used rather than a class, because React would
 * overwrite a class it does not know about when it re-renders the element.
 *
 * The hidden starting state only applies once the inline script in layout.tsx
 * has set `reveal-ready` on <html>, so content is never hidden without JavaScript.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter((el) => !el.hasAttribute("data-revealed"));

    // Each child of a staggered group gets its position, used for the CSS delay.
    for (const group of targets) {
      if (!group.matches(".reveal-stagger, .reveal-stagger-content")) continue;
      Array.from(group.children).forEach((child, i) => (child as HTMLElement).style.setProperty("--i", String(Math.min(i, 8))));
    }

    const reveal = (el: Element) => el.setAttribute("data-revealed", "");
    if (!document.documentElement.classList.contains("reveal-ready")) {
      targets.forEach(reveal);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
