/**
 * Statement text with honey drips hanging off chosen letters.
 * Each drip is attached to one character, so it moves with the text.
 */

// KNOBS: per line (0 = first line), a list of [character index, drip length in em]
// Keep line 1 and 2 drips short, they hang toward the next line.
// Keep line 3 drips under 0.6em so they stay above the divider.
const DRIPS: Record<number, Array<[number, number]>> = {
  0: [[3, 0.3], [10, 0.16]], // "Natural honey."          drips under "u" and "n"
  1: [[10, 0.14], [18, 0.26]], // "Straight from the bees." drips under "r" and "b"
  2: [[0, 0.55], [8, 0.25], [14, 0.42]], // "No preservatives." drips under "N", "r", "e"
};

export function HoneyText({ text }: { text: string }) {
  let dripCount = 0;

  return (
    <>
      {text.split("\n").map((line, lineIndex) => {
        const lineDrips = new Map(DRIPS[lineIndex] ?? []);
        return (
          <span key={lineIndex} className="block">
            {Array.from(line).map((char, i) => {
              const len = lineDrips.get(i);
              if (len === undefined) return char;
              const delay = 0.6 + dripCount++ * 0.3;
              return (
                <span key={i} className="relative inline-block">
                  {char}
                  <span
                    aria-hidden="true"
                    className="zuma-honey-drip"
                    style={
                      {
                        "--len": `${len}em`,
                        animationDelay: `${delay}s`,
                      } as React.CSSProperties
                    }
                  />
                </span>
              );
            })}
          </span>
        );
      })}
    </>
  );
}
