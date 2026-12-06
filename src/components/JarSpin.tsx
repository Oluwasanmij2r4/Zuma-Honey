import { useEffect, useRef, useState } from "react";
import { BRAND, SPIN_DIR, SPIN_FPS, SPIN_FRAME_COUNT } from "../config/site";

const FRAME_WIDTH = 304;
const FRAME_HEIGHT = 790;
const EASE_IN_SECONDS = 1.5;

function getFrameUrl(index: number): string {
  return `${SPIN_DIR}f_${String(index).padStart(3, "0")}.webp`;
}

function loadAndDecodeFrame(
  src: string,
  signal: { cancelled: boolean },
): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (signal.cancelled) {
        reject(new Error("Cancelled"));
        return;
      }
      if (typeof img.decode === "function") {
        img.decode().then(
          () => resolve(img),
          () => reject(new Error(`Failed to decode ${src}`)),
        );
      } else {
        resolve(img);
      }
    };
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

/**
 * Computes effective spin time with a smooth ease-in over the first 1.5s
 * (instantaneous speed rises from 0 to 1 via 0.5 * (1 - cos(pi * t / T))).
 */
function getEasedSpinSeconds(elapsedSeconds: number): number {
  if (elapsedSeconds <= 0) return 0;
  if (elapsedSeconds < EASE_IN_SECONDS) {
    return (
      elapsedSeconds * 0.5 -
      (EASE_IN_SECONDS / (2 * Math.PI)) *
        Math.sin((Math.PI * elapsedSeconds) / EASE_IN_SECONDS)
    );
  }
  return EASE_IN_SECONDS * 0.5 + (elapsedSeconds - EASE_IN_SECONDS);
}

/**
 * Canvas-based 360° turntable honey jar image sequence with eased spin-up,
 * offscreen/hidden pause, mobile even-frame decimation, and reduced-motion support.
 */
export function JarSpin() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(FRAME_WIDTH * dpr);
    canvas.height = Math.round(FRAME_HEIGHT * dpr);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const signal = { cancelled: false };
    const isPhone = window.innerWidth < 768;
    const step = isPhone ? 2 : 1;
    const effectiveFps = isPhone ? SPIN_FPS / 2 : SPIN_FPS;

    const frameIndices: number[] = [];
    for (let i = 0; i < SPIN_FRAME_COUNT; i += step) {
      frameIndices.push(i);
    }

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isReducedMotion = reducedMotionQuery.matches;
    let isIntersecting = true;
    let isTabVisible = document.visibilityState === "visible";
    let allLoaded = false;
    let frames: HTMLImageElement[] = [];
    let rafId = 0;
    let isRunning = false;
    let activeElapsed = 0;
    let lastTimestamp = 0;
    let lastDrawnSlot = -1;

    const drawFrame = (img: HTMLImageElement, slot: number) => {
      if (signal.cancelled) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      lastDrawnSlot = slot;
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      isRunning = false;
      lastTimestamp = 0;
    };

    const tick = (now: number) => {
      if (signal.cancelled || !isRunning) return;

      if (lastTimestamp === 0) {
        lastTimestamp = now;
      }
      const dt = Math.min((now - lastTimestamp) / 1000, 0.1);
      lastTimestamp = now;
      activeElapsed += dt;

      const effectiveSeconds = getEasedSpinSeconds(activeElapsed);
      const slot = Math.floor(effectiveSeconds * effectiveFps) % frames.length;

      if (slot !== lastDrawnSlot) {
        drawFrame(frames[slot], slot);
      }

      rafId = requestAnimationFrame(tick);
    };

    const syncPlayback = () => {
      if (signal.cancelled) return;

      if (isReducedMotion) {
        stopLoop();
        if (frames[0] && lastDrawnSlot !== 0) {
          drawFrame(frames[0], 0);
        }
        return;
      }

      const shouldRun = allLoaded && isIntersecting && isTabVisible;
      if (shouldRun && !isRunning) {
        isRunning = true;
        lastTimestamp = 0;
        rafId = requestAnimationFrame(tick);
      } else if (!shouldRun && isRunning) {
        stopLoop();
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isIntersecting = entries[0]?.isIntersecting ?? true;
        syncPlayback();
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState === "visible";
      syncPlayback();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      isReducedMotion = event.matches;
      syncPlayback();
    };
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);

    // Load frame 0 immediately so the jar draws on canvas right away
    loadAndDecodeFrame(getFrameUrl(0), signal)
      .then((frame0) => {
        if (signal.cancelled) return;
        frames = [frame0];
        drawFrame(frame0, 0);
        setCanvasReady(true);

        if (isReducedMotion) {
          return;
        }

        // Preload remaining frames in the background; start spin only if all succeed
        return Promise.all(
          frameIndices.slice(1).map((idx) => loadAndDecodeFrame(getFrameUrl(idx), signal)),
        ).then((restFrames) => {
          if (signal.cancelled) return;
          frames = [frame0, ...restFrames];
          allLoaded = true;
          syncPlayback();
        });
      })
      .catch(() => {
        // If frame 0 or any frame fails to load, stay on still frame 0 without spinning
      });

    return () => {
      signal.cancelled = true;
      stopLoop();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionQuery.removeEventListener("change", handleReducedMotionChange);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      {!canvasReady && (
        <img
          src={getFrameUrl(0)}
          alt={`${BRAND} raw honey jar`}
          className="zuma-jar-lightup pointer-events-none absolute inset-0 h-full w-full object-contain"
        />
      )}
      <canvas
        ref={canvasRef}
        aria-label={`${BRAND} raw honey jar`}
        className="zuma-jar-lightup block h-full w-full"
      />
    </div>
  );
}
