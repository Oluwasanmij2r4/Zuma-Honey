import { useEffect, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { ArrowRight } from "lucide-react";
import { BRAND, NAV_LINKS, ORDER_CTA } from "../config/site";

/**
 * Smooth scroll to the top. The hero cover follows the scroll position,
 * so the forest slides back down and the hero is revealed.
 */
function scrollToTop(e: MouseEvent) {
  e.preventDefault();
  const start = window.scrollY;
  if (start <= 0) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, 0);
    return;
  }

  // KNOB: longer pages take a little longer, capped at 1.6s
  const duration = Math.min(700, 380 + start * 0.1);
  const t0 = performance.now();
  let cancelled = false;
  const cancel = () => {
    cancelled = true;
  };
  window.addEventListener("wheel", cancel, { once: true, passive: true });
  window.addEventListener("touchstart", cancel, { once: true, passive: true });

  const ease = (t: number) => 1 - Math.pow(1 - t, 3);
  const step = (now: number) => {
    if (cancelled) return;
    const t = Math.min((now - t0) / duration, 1);
    window.scrollTo(0, start * (1 - ease(t)));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/**
 * Fixed header. Transparent over the hero; once the page scrolls it gets a
 * light dark tint and blur so it stays readable over the forest section.
 * The spacer div keeps the hero layout the same as when the header was in flow.
 */
export function HeroHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="h-[63px] w-full shrink-0 md:h-[67px]">
      {createPortal(
        <header
          className={`fixed inset-x-0 top-0 z-50 border-b border-[#fcf6ec]/10 transition-[background-color,backdrop-filter] duration-300 ${
            scrolled ? "bg-[#2e2521]/35 backdrop-blur-[8px]" : "bg-transparent"
          }`}
        >
        <div className="flex w-full items-center justify-between gap-8 px-5 py-3.5 md:px-10 md:py-4">
          {/* Left: letter-spaced uppercase wordmark */}
          <a
            href="#"
            onClick={scrollToTop}
            className="shrink-0 whitespace-nowrap text-[14px] font-medium uppercase leading-[1.2] tracking-[0.18em] text-[#fcf6ec] transition-opacity duration-200 hover:opacity-75 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#fcf6ec]"
          >
            {BRAND}
          </a>

          {/* Centre: desktop navigation links */}
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="shrink-0 whitespace-nowrap text-[14px] font-medium leading-[1.2] text-[#fcf6ec] transition-opacity duration-200 hover:opacity-70 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#fcf6ec]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Espresso Order Pill */}
          <a
            href={ORDER_CTA.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex shrink-0 items-center whitespace-nowrap rounded-[20px] border border-[#fcf6ec] bg-[#2e2521] py-[10px] pl-[20px] pr-[60px] text-[14px] font-medium leading-none text-[#fcf6ec] transition-opacity duration-200 hover:opacity-90 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#fcf6ec]"
          >
            <span>{ORDER_CTA.label}</span>
            <span
              aria-hidden="true"
              className="absolute right-[5px] top-1/2 flex h-[26px] w-[26px] -translate-y-1/2 items-center justify-center rounded-full bg-[#fcf6ec] text-[#2e2521] transition-transform duration-200 group-hover:translate-x-[1px]"
            >
              <ArrowRight size={14} strokeWidth={1.25} />
            </span>
          </a>
          </div>
        </header>,
        document.body
      )}
    </div>
  );
}
