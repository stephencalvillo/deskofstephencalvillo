"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";

type Sticker = {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  body: string;
};

const FRAME = { width: 1440, height: 1024 };

const STICKERS: Sticker[] = [
  {
    id: "long-beach",
    label: "Long Beach State",
    x: 362,
    y: 450,
    w: 84,
    h: 103,
    color: "rgba(172, 188, 255, 0.25)",
    body: "My design roots and education chapter.",
  },
  {
    id: "group-201",
    label: "Fullscreen",
    x: 751,
    y: 430,
    w: 135,
    h: 135,
    color: "rgba(176, 255, 228, 0.22)",
    body: "Product design chapter focused on immersive product thinking.",
  },
  {
    id: "fullscreen-sticker",
    label: "Case Study Card",
    x: 964.0078,
    y: 495.217,
    w: 114.2021,
    h: 64.9277,
    color: "rgba(255, 239, 184, 0.22)",
    body: "A chapter for your selected deep-dive work samples.",
  },
  {
    id: "stripe",
    label: "Stripe",
    x: 968.3227,
    y: 157.2243,
    w: 146.0265,
    h: 146.0265,
    color: "rgba(146, 132, 255, 0.28)",
    body: "Designing AI-powered business tools and simplifying complexity.",
  },
  {
    id: "heirloom",
    label: "Heirloom",
    x: 820,
    y: 294.9805,
    w: 136.6065,
    h: 136.6065,
    color: "rgba(255, 205, 235, 0.2)",
    body: "Personal brand and independent creative work chapter.",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    x: 993.1074,
    y: 309.1963,
    w: 107.5231,
    h: 106.5272,
    color: "rgba(116, 189, 255, 0.28)",
    body: "Professional network and leadership story.",
  },
  {
    id: "lyft",
    label: "Lyft",
    x: 899.2578,
    y: 416.3604,
    w: 151.4031,
    h: 118.0207,
    color: "rgba(255, 114, 203, 0.28)",
    body: "End-to-end product experiences and systems thinking at scale.",
  },
];

export default function Home() {
  const [activeSticker, setActiveSticker] = useState<Sticker | null>(null);
  const [showGallery, setShowGallery] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [glow, setGlow] = useState("rgba(93, 125, 255, 0.15)");
  const [glowIntensity, setGlowIntensity] = useState(0.45);
  const [pulse, setPulse] = useState(false);

  const glowStyle = useMemo(
    () => ({
      opacity: pulse ? glowIntensity + 0.22 : glowIntensity,
      background: `radial-gradient(100% 90% at 50% 0%, ${glow}, transparent 72%)`,
      transition: "all 240ms ease",
    }),
    [glow, glowIntensity, pulse],
  );

  const handleHover = (color: string, intensity = 0.66) => {
    setGlow(color);
    setGlowIntensity(intensity);
  };

  const handleHoverEnd = () => {
    setGlow("rgba(93, 125, 255, 0.15)");
    setGlowIntensity(0.45);
  };

  const handlePulse = () => {
    setPulse(true);
    window.setTimeout(() => setPulse(false), 220);
  };

  return (
    <main className="min-h-screen bg-[#080b11] text-white">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/35 backdrop-blur-md">
        <nav className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between px-5 text-sm">
          <span className="font-semibold tracking-[0.2em] text-white/85">
            THE DESK OF STEPHEN CALVILLO
          </span>
          <div className="flex items-center gap-4 text-white/80">
            <Link href="/work">Work</Link>
            <Link href="/about">About</Link>
            <Link href="/resume">Resume</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </nav>
      </header>

      <section className="mx-auto flex w-full max-w-[1440px] px-2 pt-16 pb-6">
        <div className="relative aspect-[1440/1024] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0d13]">
          <Image
            src="/assets/desk-scene-full.svg"
            alt="Top-down desk scene"
            fill
            priority
            className="object-cover"
            draggable={false}
          />

          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-x-0 top-0 h-[38%] blur-3xl" style={glowStyle} />
          </div>

          {STICKERS.map((sticker) => (
            <button
              key={sticker.id}
              type="button"
              aria-label={`${sticker.label} sticker`}
              onMouseEnter={() => handleHover(sticker.color)}
              onMouseLeave={handleHoverEnd}
              onClick={() => {
                setActiveSticker(sticker);
                handlePulse();
              }}
              className="absolute rounded-md border border-transparent transition hover:border-white/35 focus-visible:border-white/60 focus-visible:outline-none"
              style={{
                left: `${(sticker.x / FRAME.width) * 100}%`,
                top: `${(sticker.y / FRAME.height) * 100}%`,
                width: `${(sticker.w / FRAME.width) * 100}%`,
                height: `${(sticker.h / FRAME.height) * 100}%`,
              }}
            />
          ))}

          <button
            type="button"
            aria-label="Open music player"
            onMouseEnter={() => handleHover("rgba(255, 205, 140, 0.24)")}
            onMouseLeave={handleHoverEnd}
            onClick={() => {
              setShowPlayer(true);
              handlePulse();
            }}
            className="absolute rounded-3xl border border-transparent transition hover:border-white/35 focus-visible:border-white/60 focus-visible:outline-none"
            style={{
              left: `${(43.586 / FRAME.width) * 100}%`,
              top: `${(507 / FRAME.height) * 100}%`,
              width: `${(283.663 / FRAME.width) * 100}%`,
              height: `${(427.913 / FRAME.height) * 100}%`,
            }}
          />

          <button
            type="button"
            aria-label="Open personal photo gallery"
            onMouseEnter={() => handleHover("rgba(255, 246, 206, 0.22)")}
            onMouseLeave={handleHoverEnd}
            onClick={() => {
              setShowGallery(true);
              handlePulse();
            }}
            className="absolute rounded-md border border-transparent transition hover:border-white/35 focus-visible:border-white/60 focus-visible:outline-none"
            style={{
              left: `${(1315 / FRAME.width) * 100}%`,
              top: `${(197.4336 / FRAME.height) * 100}%`,
              width: `${(169.8885 / FRAME.width) * 100}%`,
              height: `${(317.0243 / FRAME.height) * 100}%`,
            }}
          />

          <button
            type="button"
            aria-label="Keyboard hover feedback"
            onMouseEnter={() => handleHover("rgba(152, 201, 255, 0.2)", 0.58)}
            onMouseLeave={handleHoverEnd}
            className="absolute rounded-md border border-transparent transition hover:border-white/25 focus-visible:border-white/50 focus-visible:outline-none"
            style={{
              left: `${(238 / FRAME.width) * 100}%`,
              top: `${(659 / FRAME.height) * 100}%`,
              width: `${(963.125 / FRAME.width) * 100}%`,
              height: `${(262.5 / FRAME.height) * 100}%`,
            }}
          />

          <button
            type="button"
            aria-label="Mouse hover feedback"
            onMouseEnter={() => handleHover("rgba(152, 201, 255, 0.2)", 0.58)}
            onMouseLeave={handleHoverEnd}
            className="absolute rounded-full border border-transparent transition hover:border-white/25 focus-visible:border-white/50 focus-visible:outline-none"
            style={{
              left: `${(1262.3809 / FRAME.width) * 100}%`,
              top: `${(639 / FRAME.height) * 100}%`,
              width: `${(166.5456 / FRAME.width) * 100}%`,
              height: `${(298.0099 / FRAME.height) * 100}%`,
            }}
          />
        </div>
      </section>

      {activeSticker && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/65 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#10131b] p-6 shadow-2xl shadow-black/50">
            <div className="mb-3 flex items-start justify-between">
              <h2 className="text-xl font-semibold">{activeSticker.label}</h2>
              <button
                type="button"
                className="rounded px-2 py-1 text-sm text-white/80 hover:bg-white/10"
                onClick={() => setActiveSticker(null)}
              >
                Close
              </button>
            </div>
            <p className="text-sm leading-6 text-white/75">{activeSticker.body}</p>
          </div>
        </div>
      )}

      {showGallery && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-white/15 bg-[#10131b] p-6 shadow-2xl shadow-black/50">
            <div className="mb-3 flex items-start justify-between">
              <h2 className="text-xl font-semibold">Personal Gallery</h2>
              <button
                type="button"
                className="rounded px-2 py-1 text-sm text-white/80 hover:bg-white/10"
                onClick={() => setShowGallery(false)}
              >
                Close
              </button>
            </div>
            <p className="text-sm text-white/70">
              Add your selected photos in `public/photos` and we will wire this to a proper
              lightbox in the next pass.
            </p>
          </div>
        </div>
      )}

      {showPlayer && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
          <div className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#10131b] p-6 shadow-2xl shadow-black/50">
            <div className="mb-3 flex items-start justify-between">
              <h2 className="text-xl font-semibold">Now Playing</h2>
              <button
                type="button"
                className="rounded px-2 py-1 text-sm text-white/80 hover:bg-white/10"
                onClick={() => setShowPlayer(false)}
              >
                Close
              </button>
            </div>
            <div className="mb-4 flex items-center gap-4">
              <div className="h-16 w-16 animate-spin rounded-full border border-white/15 bg-[url('/assets/music-player.png')] bg-cover [animation-duration:6s]" />
              <p className="text-sm text-white/75">
                Spotify embed is supported. Share your playlist URL and I will lock this to your
                exact mix.
              </p>
            </div>
            <iframe
              title="Spotify Playlist"
              src="https://open.spotify.com/embed/playlist/37i9dQZF1DX4dyzvuaRJ0n?utm_source=generator"
              width="100%"
              height="352"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-xl border-0"
            />
          </div>
        </div>
      )}
    </main>
  );
}
