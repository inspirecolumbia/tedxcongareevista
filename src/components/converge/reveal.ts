import { useEffect, type RefObject } from "react";

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const REVEAL = [
  ".panel .txt>*",
  ".meet span",
  ".speakers .txt>*",
  ".head>*,.views>*",
  ".talks,.mq",
  ".tedx>img,.tedx>div>*",
  ".involved h2,.involved li",
  ".alerts>*",
];

/** Lifts each part of the page into place the first time it scrolls into view. */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          seen.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const selector of REVEAL) {
      root.current!.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
        el.classList.add("rise");
        el.style.setProperty("--d", `${(i % 4) * 80}ms`);
        seen.observe(el);
      });
    }
    return () => seen.disconnect();
  }, [root]);
}
