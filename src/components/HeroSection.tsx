import { GlassWater, Hexagon, ThermometerSnowflake } from "lucide-react";
import {
  BRAND,
  HERO_FEATURES,
  HERO_META,
  HERO_STATEMENT,
} from "../config/site";
import { HeroBackground } from "./HeroBackground";
import { HeroHeader } from "./HeroHeader";
import { HoneyJar } from "./HoneyJar";

function FeatureIcon({
  icon,
}: {
  icon: (typeof HERO_FEATURES)[number]["icon"];
}) {
  switch (icon) {
    case "hexagon":
      return <Hexagon size={15} strokeWidth={1.25} className="shrink-0 text-[#fcf6ec]" aria-hidden="true" />;
    case "thermometer":
      return (
        <ThermometerSnowflake
          size={15}
          strokeWidth={1.25}
          className="shrink-0 text-[#fcf6ec]"
          aria-hidden="true"
        />
      );
    case "container":
      return <GlassWater size={15} strokeWidth={1.25} className="shrink-0 text-[#fcf6ec]" aria-hidden="true" />;
  }
}

/**
 * Full-screen ZUMA honey hero section.
 */
export function HeroSection() {
  return (
    <section
      aria-label={`${BRAND} hero`}
      className="relative flex min-h-[100dvh] w-full flex-col overflow-hidden bg-[#cec1b2] text-[#fcf6ec] md:h-screen"
    >
      {/* Background wall + --wall-tint */}
      <HeroBackground />

      {/* Transparent top navigation */}
      <HeroHeader />

      {/* Upper half: Giant wordmark + first full-width hairline divider */}
      <div className="relative z-10 flex w-full flex-col">
        <div className="flex w-full justify-center px-4 pt-4 pb-2 md:px-10 md:pt-[7vh] md:pb-2">
          <h1
            className="relative inline-block select-none font-bold leading-[0.8] tracking-[-0.03em] text-[#fcf6ec] text-[32vw] md:text-[min(31vw,56vh)] [--zu-gap:0em] [--um-gap:0em] [--reg-x:0.5em] [--reg-y:0.08em] md:[--zu-gap:0.08em] md:[--um-gap:0.36em] md:[--reg-x:0.58em] md:-translate-x-[0.04em]"
          >
            <span style={{ marginRight: "var(--zu-gap)" }}>Z</span>
            <span style={{ marginRight: "var(--um-gap)" }}>U</span>
            <span>MA</span>
            <span
              aria-hidden="true"
              className="absolute text-[0.15em] font-medium leading-none tracking-normal"
              style={{ left: "calc(100% - var(--reg-x))", top: "var(--reg-y)" }}
            >
              ®
            </span>
          </h1>
        </div>

        {/* Hairline divider 1 (full-width, 1px cream at 15% opacity) */}
        <div className="w-full border-t border-[#fcf6ec]/15">
          <div className="flex w-full items-start justify-between px-5 pt-2.5 text-[12px] font-normal leading-[1.4] text-[#fcf6ec] md:px-10 md:pt-3">
            {/* Left utility label with small dot */}
            <div className="flex items-start gap-2 md:items-center">
              <span
                aria-hidden="true"
                className="mt-[6px] inline-block h-[4px] w-[4px] shrink-0 rounded-full bg-[#fcf6ec] md:mt-0"
              />
              <span className="max-w-[24vw] text-[11px] leading-[1.3] md:max-w-none md:text-[12px] md:leading-[1.4]">
                {HERO_META.batchLabel}
              </span>
            </div>

            {/* Right desktop stacked features (left-aligned column on right side) */}
            <div className="flex flex-col items-end">
              <ul className="mt-0 hidden flex-col items-start gap-2.5 text-left md:flex">
                {HERO_FEATURES.map((feature) => (
                  <li
                    key={feature.id}
                    className="flex items-center gap-[10px] text-left text-[12px] font-normal leading-[1.4] text-[#fcf6ec]"
                  >
                    <FeatureIcon icon={feature.icon} />
                    <span>{feature.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Centered Honey Jar:
          Desktop: 64vh tall, starts 31vh from top, centered, layered ABOVE giant text & divider 1
          Mobile: 58vh tall, overlaps lower part of giant text & sits above the 3 features */}
      <div className="pointer-events-none relative z-20 mx-auto -mt-[16vw] h-[50vh] w-fit md:mt-0 md:absolute md:left-[calc(50%_-_0.06*min(31vw,56vh))] md:top-[29vh] md:h-[64vh] md:-translate-x-1/2">
        <HoneyJar />
      </div>

      {/* Mobile: 3 features moved directly under the jar */}
      <ul className="relative z-10 mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-5 md:hidden">
        {HERO_FEATURES.map((feature) => (
          <li
            key={feature.id}
            className="flex items-center gap-[10px] text-[12px] font-normal leading-[1.4] text-[#fcf6ec]"
          >
            <FeatureIcon icon={feature.icon} />
            <span>{feature.label}</span>
          </li>
        ))}
      </ul>

      {/* Bottom statement + lower hairline divider */}
      <div className="relative z-10 mt-auto flex w-full flex-col pt-4 md:pt-0">
        <div className="px-5 pb-4 md:px-10 md:pb-6">
          <div className="relative w-fit">
            <p className="zuma-statement max-w-[300px] whitespace-pre-line text-[19px] text-[#fcf6ec] sm:max-w-[420px] sm:text-[23px] md:max-w-[440px] md:text-[28px]">
              {HERO_STATEMENT.split("\n").map((line, i) => (
                <span key={i} className="block">
                  {line.split(/(honey)/i).map((part, j) =>
                    part.toLowerCase() === "honey" ? (
                      <span key={j} className="text-[#ffc45a]">
                        {part}
                      </span>
                    ) : (
                      part
                    )
                  )}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* Hairline divider 2 (full-width, 1px cream at 15% opacity) */}
        <div className="w-full border-t border-[#fcf6ec]/15">
          <div className="flex w-full items-center justify-between px-5 py-3 text-[12px] font-normal leading-[1.4] text-[#fcf6ec] md:px-10 md:py-3.5">
            <span>{HERO_META.scrollLabel}</span>
            <span
              aria-hidden="true"
              className="inline-block h-[4px] w-[4px] shrink-0 rounded-full bg-[#fcf6ec]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
