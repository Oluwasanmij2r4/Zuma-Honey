import { JarSpin } from "./JarSpin";

/**
 * Spinning honey jar sequence with a soft radial amber glow behind it.
 */
export function HoneyJar() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {/* Soft radial amber glow behind the jar */}
      <div
        aria-hidden="true"
        className="zuma-amber-glow-fade pointer-events-none absolute left-1/2 top-1/2 z-0 h-[170%] w-[520%] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,184,74,1) 0%, rgba(255,184,74,0.6) 32%, rgba(255,184,74,0) 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Jar vessel container matching 304:790 frame aspect ratio */}
      <div className="relative z-10 aspect-[304/790] h-full max-w-full">
        <JarSpin />
      </div>
    </div>
  );
}
