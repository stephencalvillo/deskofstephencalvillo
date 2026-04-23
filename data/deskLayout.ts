/** Figma frame `desk-scene` (12:4096) — 1440×1024, top-left origin. */
export const FRAME = { w: 1440, h: 1024 } as const;

export type DeskRect = { x: number; y: number; w: number; h: number };

export function rectPct(r: DeskRect) {
  return {
    left: `${(r.x / FRAME.w) * 100}%`,
    top: `${(r.y / FRAME.h) * 100}%`,
    width: `${(r.w / FRAME.w) * 100}%`,
    height: `${(r.h / FRAME.h) * 100}%`,
  } as const;
}

/** Insets for Spotify + Figma UI inside the phone chrome (`screen-here` in Figma). */
export const PHONE_SCREEN_INSET = {
  leftPct: (6 / 283.6634903252125) * 100,
  topPct: (6 / 427.9132712185383) * 100,
  widthPct: (268.9665520489216 / 283.6634903252125) * 100,
  heightPct: (413.2163329422474 / 427.9132712185383) * 100,
} as const;

export const deskmat: DeskRect = { x: 10, y: 144, w: 1420, h: 870 };
export const screenGlow: DeskRect = { x: 0, y: 0, w: 1440, h: 354 };
export const macbook: DeskRect = { x: 322, y: -21, w: 975.7095336914062, h: 606.6487426757812 };
export const coffee: DeskRect = {
  x: 296.4306640625,
  y: 388.8828125,
  w: 453.28070448132894,
  h: 460.06787731259783,
};
export const keyboard: DeskRect = { x: 238, y: 659, w: 963.125, h: 262.5 };
export const mouse: DeskRect = {
  x: 1262.380859375,
  y: 639,
  w: 166.5455985115841,
  h: 298.00991651345976,
};
export const phone: DeskRect = {
  x: 43.58647537231445,
  y: 507,
  w: 283.6634903252125,
  h: 427.9132712185383,
};
export const photobooth: DeskRect = {
  x: 1315,
  y: 197.43359375,
  w: 169.8884927481413,
  h: 317.024348936975,
};

export type StickerDef = {
  id: string;
  label: string;
  src: string;
  box: DeskRect;
  glow: string;
  body: string;
};

export const stickers: StickerDef[] = [
  {
    id: "long-beach",
    label: "Long Beach State",
    src: "/assets/long-beach-logo.svg",
    box: { x: 362, y: 450, w: 84, h: 103 },
    glow: "rgba(172, 188, 255, 0.25)",
    body: "My design roots and education chapter.",
  },
  {
    id: "featured",
    label: "Featured work",
    src: "/assets/Group 201.svg",
    box: { x: 751, y: 430, w: 135, h: 135 },
    glow: "rgba(176, 255, 228, 0.22)",
    body: "A highlighted project or era from your portfolio.",
  },
  {
    id: "fullscreen-card",
    label: "Case study",
    src: "/assets/fullscreen-sticker.svg",
    box: { x: 964.0078125, y: 495.217041015625, w: 114.2021484375, h: 64.927734375 },
    glow: "rgba(255, 239, 184, 0.22)",
    body: "A chapter for your selected deep-dive work samples.",
  },
  {
    id: "personal-mark",
    label: "Personal mark",
    src: "/assets/stephencalvillodesign-sticker.svg",
    box: { x: 675.2675170898438, y: 298.3054504394531, w: 82.24597930908203, h: 97.04207611083984 },
    glow: "rgba(255, 205, 235, 0.2)",
    body: "Identity, voice, and how you show up in the work.",
  },
  {
    id: "stripe",
    label: "Stripe",
    src: "/assets/stripe-sticker.svg",
    box: { x: 968.3226928710938, y: 157.22433471679688, w: 146.026454457824, h: 146.02645445782355 },
    glow: "rgba(146, 132, 255, 0.28)",
    body: "Designing AI-powered business tools and simplifying complexity.",
  },
  {
    id: "heirloom",
    label: "Heirloom",
    src: "/assets/heirloom-sticker.svg",
    box: { x: 820, y: 294.98046875, w: 136.6065129201961, h: 136.60651292019566 },
    glow: "rgba(255, 205, 235, 0.2)",
    body: "Personal brand and independent creative work chapter.",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    src: "/assets/linkedin-sticker.svg",
    box: { x: 993.107421875, y: 309.1962890625, w: 107.52312762276779, h: 106.52722393546583 },
    glow: "rgba(116, 189, 255, 0.28)",
    body: "Professional network and leadership story.",
  },
  {
    id: "lyft",
    label: "Lyft",
    src: "/assets/lyft-sticker.svg",
    box: { x: 899.2578125, y: 416.3603515625, w: 151.40312556197114, h: 118.02073680395551 },
    glow: "rgba(255, 114, 203, 0.28)",
    body: "End-to-end product experiences and systems thinking at scale.",
  },
];
