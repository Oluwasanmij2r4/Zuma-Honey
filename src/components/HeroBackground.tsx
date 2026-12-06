import { BRAND, IMAGES, USE_PLACEHOLDERS } from "../config/site";
import { HeroHoneycomb } from "./HeroHoneycomb";

/**
 * Full-bleed hero backdrop with wall tint overlay.
 * Renders soft Stone Haze architectural placeholders when USE_PLACEHOLDERS is true,
 * and switches to responsive <picture> WebP assets when false.
 */
export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {USE_PLACEHOLDERS ? (
        // PLACEHOLDER, replace with real images
        <div className="relative h-full w-full bg-[#cec1b2]">
          {/* Soft blurred diagonal darker-tan architectural shadow shapes */}
          <div
            className="absolute -left-[12%] -top-[10%] h-[78vh] w-[58vw] -rotate-[24deg] rounded-full bg-[#8f7c66]/35"
            style={{ filter: "blur(76px)" }}
          />
          <div
            className="absolute -bottom-[16%] right-[4%] h-[68vh] w-[48vw] -rotate-[22deg] rounded-full bg-[#7a6650]/30"
            style={{ filter: "blur(80px)" }}
          />
          <div
            className="absolute left-[28%] top-[18%] h-[42vh] w-[36vw] -rotate-[26deg] rounded-full bg-[#a8957f]/25"
            style={{ filter: "blur(72px)" }}
          />
        </div>
      ) : (
        <picture className="block h-full w-full">
          <source media="(min-width: 768px)" srcSet={IMAGES.heroBgDesktop} />
          <img
            src={IMAGES.heroBgMobile}
            alt={`${BRAND} architectural stone wall backdrop`}
            className="h-full w-full object-cover"
          />
        </picture>
      )}

      {/* Wall tint layer: sits above the wall and below text and jar */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "var(--wall-tint)" }}
      />

      {/* Golden wash: warms the whole wall, strongest around the jar */}
      <div
        className="zuma-wash-fade absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 75% at 49% 60%, rgba(255,176,64,0.42) 0%, rgba(255,176,64,0.20) 40%, rgba(255,176,64,0) 78%), rgba(200,140,60,0.10)",
        }}
      />

      {/* Honeycomb outlines */}
      <HeroHoneycomb />
    </div>
  );
}
