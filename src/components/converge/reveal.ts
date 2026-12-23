import { useEffect, type RefObject } from "react";

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const REVEAL = [
  ".panel .txt>*",
  ".meet span",
  ".speakers .txt>*",
  ".head>*,.views>*",
  ".talks,.mq",
  ".tedx>picture,.tedx>div>*",
  ".involved h2,.involved li",
  ".alerts>*",
  ".sec>*,.rivers .txt>*,.rivers svg",
];

/** Lifts each part of the page into place the first time it scrolls into view. */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    // A flick on a phone moves faster than the fade, so start before the part is on screen.
    const ahead = window.matchMedia("(hover: none)").matches ? "40%" : "0px";
    const watch = (margin: string) =>
      new IntersectionObserver(
        (entries, observer) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        },
        { rootMargin: `0px 0px ${margin} 0px` },
      );
    const early = watch(ahead);
    // The parts that slide in from both sides and meet have to be seen doing it.
    const onScreen = watch("-15%");
    for (const selector of REVEAL) {
      root.current!.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
        el.classList.add("rise");
        el.style.setProperty("--d", `${(i % 4) * 50}ms`);
        (el.matches(".meet span, .speakers h2, .rivers svg") ? onScreen : early).observe(el);
      });
    }
    return () => {
      early.disconnect();
      onScreen.disconnect();
    };
  }, [root]);
}
