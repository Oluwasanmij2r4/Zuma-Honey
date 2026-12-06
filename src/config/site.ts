/**
 * Single configuration source for ZUMA hero content, links, and asset paths.
 * Toggle USE_PLACEHOLDERS to false once real WebP assets are placed in /public/images/.
 */

export const SPIN_FRAME_COUNT = 144;
export const SPIN_FPS = 16;
export const SPIN_DIR = "/images/jar-spin/";

export const BRAND = "ZUMA";

export const WHATSAPP_URL = "https://wa.me/234XXXXXXXXXX";

export const USE_PLACEHOLDERS = false;

export const USE_3D_JAR = false;

export const IMAGES = {
  heroBgDesktop: "/images/hero-bg-desktop.webp",
  heroBgMobile: "/images/hero-bg-mobile.webp",
  jarOff: "/images/jar-off.webp",
  jarOn: "/images/jar-on.webp",
} as const;

export const NAV_LINKS = [
  { label: "Honeys", href: "#honeys" },
  { label: "The Hive", href: "#the-hive" },
  { label: "How to Use", href: "#how-to-use" },
  { label: "Company", href: "#company" },
  { label: "FAQ", href: "#faq" },
] as const;

export const ORDER_CTA = {
  label: "Order Now",
  href: WHATSAPP_URL,
} as const;

export const HERO_META = {
  batchLabel: "zuma (n.) honey, in Hausa.",
  copyright: "© 2026",
  scrollLabel: "Scroll down",
} as const;

export const HERO_FEATURES = [
  { id: "harvested", label: "Hive harvested", icon: "hexagon" },
  { id: "unheated", label: "Never heated", icon: "thermometer" },
  { id: "glass", label: "Packed in glass", icon: "container" },
] as const;

export const HERO_STATEMENT = "Natural honey.\nStraight from the bees.\nNo preservatives.";

// ---- Forest section ----
export const FOREST_IMAGES = {
  desktop: "/images/forest-bg-desktop.webp",
  mobile: "/images/forest-bg-mobile.webp",
} as const;

// KNOBS (milliseconds)
export const FOREST_HOLD_MS = 5000; // how long each message stays
export const FOREST_SWAP_MS = 1000; // how long the swipe takes

export const FOREST_MESSAGES = [
  {
    icon: "flower",
    headline: "Every jar begins with bees working the flowers of the forest.",
    card: "The bees do the work. We open the hive, take the honey, and leave them theirs.",
  },
  {
    icon: "hexagon",
    headline: "We sieve the honey through cloth and pour it into glass. That is all.",
    card: "No heating, no mixing and no additives. It reaches you as the bees left it.",
  },
] as const;
