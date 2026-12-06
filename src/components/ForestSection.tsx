import { useEffect, useRef, useState } from "react";
import { Flower2, Hexagon } from "lucide-react";
import {
  FOREST_HOLD_MS,
  FOREST_IMAGES,
  FOREST_MESSAGES,
  FOREST_SWAP_MS,
} from "../config/site";

const ICONS = { flower: Flower2, hexagon: Hexagon } as const;
const COUNT = FOREST_MESSAGES.length;

/**
 * Each message sits in the same grid cell. The active one rests in place,
 * the one that just left swipes up and out, and the waiting one parks below,
 * ready to swipe up into the clipped area.
 */
function layerClass(i: number, index: number, leaving: number | null, started: boolean) {
  const base =
    "col-start-1 row-start-1 motion-reduce:translate-y-0 motion-reduce:transition-none";
  const ease = "transition-[transform,opacity] ease-[cubic-bezier(0.65,0,0.2,1)]";
  if (started && i === index) return `${base} ${ease} translate-y-0 opacity-100`;
  if (i === leaving) return `${base} ${ease} -translate-y-[130%] opacity-0`;
  return `${base} transition-none translate-y-[130%] opacity-0`;
}

export function ForestSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leaveTimer = useRef<number | undefined>(undefined);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);

  // Start when the section is half on screen, pause when it leaves.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pause when the browser tab is hidden.
  useEffect(() => {
    const onVis = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // The timer: hold, then swipe to the next message, looping forever.
  useEffect(() => {
    if (!started || !inView || !pageVisible) return;
    const t = window.setTimeout(() => {
      setLeaving(index);
      setIndex((index + 1) % COUNT);
      window.clearTimeout(leaveTimer.current);
      leaveTimer.current = window.setTimeout(() => setLeaving(null), FOREST_SWAP_MS + 60);
    }, FOREST_HOLD_MS);
    return () => window.clearTimeout(t);
  }, [index, started, inView, pageVisible]);

  useEffect(() => () => window.clearTimeout(leaveTimer.current), []);

  const swapStyle = { transitionDuration: `${FOREST_SWAP_MS}ms` };

  return (
    <section
      id="forest"
      ref={sectionRef}
      aria-label="Where the honey comes from"
      className="relative z-10 flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#141a13] text-[#fcf6ec] md:h-screen"
    >
      {/* Background photo */}
      <picture>
        <source media="(max-width: 767px)" srcSet={FOREST_IMAGES.mobile} />
        <img
          src={FOREST_IMAGES.desktop}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-bottom md:object-center"
        />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0f1410]/50 via-[#0f1410]/0 to-[#0f1410]/25"
      />

      {/* Headline: swipes up and out, next one swipes up in */}
      <div className="relative z-10 w-full px-6 text-center">
        <div className="zuma-forest-headline mx-auto grid max-w-[15em] overflow-hidden py-[0.2em] text-[26px] sm:text-[34px] md:text-[44px]">
          {FOREST_MESSAGES.map((m, i) => (
            <p
              key={m.headline}
              aria-hidden={i !== index}
              className={layerClass(i, index, leaving, started)}
              style={swapStyle}
            >
              {m.headline}
            </p>
          ))}
        </div>
      </div>

      {/* Glass card: top on phones (keeps the hives clear), right side on desktop */}
      <div
        className={`absolute left-5 right-5 top-[84px] z-10 rounded-[10px] border border-[#fcf6ec]/15 bg-[#fcf6ec]/10 backdrop-blur-[12px] transition-opacity duration-[1200ms] md:left-auto md:right-10 md:top-[34%] md:w-[280px] ${
          started ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="grid overflow-hidden">
          {FOREST_MESSAGES.map((m, i) => {
            const Icon = ICONS[m.icon];
            return (
              <div
                key={m.card}
                aria-hidden={i !== index}
                className={`p-4 md:p-5 ${layerClass(i, index, leaving, started)}`}
                style={swapStyle}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#fcf6ec]/30">
                  <Icon size={18} strokeWidth={1.25} />
                </span>
                <p className="mt-6 text-[13px] font-medium leading-[1.45] text-[#fcf6ec]/90 md:mt-12">
                  {m.card}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
