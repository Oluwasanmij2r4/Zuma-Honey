import { useEffect, useRef, type ReactNode } from "react";

// KNOBS
const DRIFT_VH = 20; // how far the hero drifts up while it is being covered
const DIM = 0.6; // how dark the hero gets once fully covered (0 to 1)

/**
 * Pins the hero in place. The forest section scrolls up over it, while the
 * hero drifts up slightly and darkens. Once covered, the hero is switched off
 * so the jar animation stops running.
 */
export function HeroCover({ children }: { children: ReactNode }) {
  const innerRef = useRef<HTMLDivElement>(null);
  const dimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const inner = innerRef.current;
      const dim = dimRef.current;
      if (!inner || !dim) return;
      const p = Math.min(Math.max(window.scrollY / window.innerHeight, 0), 1);
      inner.style.top = `${-p * DRIFT_VH}vh`;
      dim.style.opacity = String(p * DIM);
      inner.style.display = p >= 1 ? "none" : "";
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
      <div ref={innerRef} className="relative h-full w-full">
        {children}
      </div>
      <div
        ref={dimRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40 bg-[#0f1410] opacity-0"
      />
    </div>
  );
}
