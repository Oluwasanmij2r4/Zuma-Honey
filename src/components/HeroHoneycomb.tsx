/**
 * Thin hexagon outlines over the wall. Cream lines fade out wide,
 * amber lines glow only near the jar. Flat, no shadows.
 */

// KNOBS
const CENTER = "49% 60%"; // where the comb is brightest (near the jar)
const CREAM_OPACITY = 0.26;
const AMBER_OPACITY = 0.6;
const FADE_W = 65; // % of screen width where the comb has fully faded
const FADE_H = 75; // % of screen height where the comb has fully faded

const MASK_WIDE = `radial-gradient(ellipse ${FADE_W}% ${FADE_H}% at ${CENTER}, #000 0%, rgba(0,0,0,0.6) 35%, transparent 100%)`;
const MASK_TIGHT = `radial-gradient(ellipse 30% 42% at ${CENTER}, #000 0%, transparent 100%)`;

function HexLayer({
  id,
  stroke,
  opacity,
  mask,
}: {
  id: string;
  stroke: string;
  opacity: number;
  mask: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      style={{ opacity, maskImage: mask, WebkitMaskImage: mask }}
    >
      <defs>
        <pattern id={id} width="55.426" height="96" patternUnits="userSpaceOnUse">
          <path
            d="M27.713 0L55.426 16V48L27.713 64L0 48V16Z M27.713 64V96"
            fill="none"
            stroke={stroke}
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export function HeroHoneycomb() {
  return (
    <div aria-hidden="true" className="zuma-wash-fade pointer-events-none absolute inset-0">
      <HexLayer id="zuma-hex-cream" stroke="#fcf6ec" opacity={CREAM_OPACITY} mask={MASK_WIDE} />
      <HexLayer id="zuma-hex-amber" stroke="#ffb84a" opacity={AMBER_OPACITY} mask={MASK_TIGHT} />
    </div>
  );
}
