/**
 * Flat honey edge with drips, laid over the top of the hero statement.
 * Flat fills only, no shadows.
 */

// KNOBS: each drip is [x position, length, width], in a 400-wide drawing
const DRIPS: Array<[number, number, number]> = [
  [34, 58, 12],
  [128, 28, 10],
  [236, 88, 14],
  [338, 42, 10],
];
const HONEY = "#f5a524";
const BAND_HEIGHT = 12;

export function HoneyDrip() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 100"
      className="pointer-events-none absolute left-0 top-[-4px] z-10 h-auto w-full overflow-visible"
    >
      {/* the honey edge */}
      <rect x="0" y="0" width="400" height={BAND_HEIGHT} rx={BAND_HEIGHT / 2} fill={HONEY} />

      {DRIPS.map(([x, len, w], i) => (
        <g
          key={x}
          className="zuma-drip"
          style={{ animationDelay: `${0.4 + i * 0.35}s` }}
        >
          <rect x={x - w / 2} y="2" width={w} height={len} rx={w / 2} fill={HONEY} />
          {/* small highlight on each drip */}
          <rect x={x - w / 2 + 2.5} y="8" width="2" height={Math.max(len - 18, 6)} rx="1" fill="#ffffff" opacity="0.35" />
        </g>
      ))}
    </svg>
  );
}
