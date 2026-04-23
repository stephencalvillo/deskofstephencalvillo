"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  coffee,
  deskmat,
  keyboard,
  macbook,
  mouse,
  phone as phoneBox,
  photobooth,
  PHONE_SCREEN_INSET,
  rectPct,
  screenGlow,
  stickers,
  type StickerDef,
} from "@/data/deskLayout";
import { DeskAsset } from "@/components/desk/DeskAsset";
import { PhoneMusicScreen } from "@/components/desk/PhoneMusicScreen";

export function TopDownDeskScene() {
  const [activeSticker, setActiveSticker] = useState<StickerDef | null>(null);
  const [showGallery, setShowGallery] = useState(false);
  const [showCoffee, setShowCoffee] = useState(false);
  const [glow, setGlow] = useState("rgba(93, 125, 255, 0.15)");
  const [glowIntensity, setGlowIntensity] = useState(0.45);
  const [pulse, setPulse] = useState(false);

  const keyboardAudio = useRef<HTMLAudioElement | null>(null);
  const mouseAudio = useRef<HTMLAudioElement | null>(null);
  const lastKeySound = useRef(0);
  const lastMouseSound = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const k = new Audio("/audio/keyboard.mp3");
    const m = new Audio("/audio/mouse.mp3");
    k.preload = m.preload = "auto";
    k.volume = 0.25;
    m.volume = 0.25;
    keyboardAudio.current = k;
    mouseAudio.current = m;
    return () => {
      k.pause();
      m.pause();
    };
  }, []);

  const glowStyle = useMemo(
    () => ({
      opacity: pulse ? glowIntensity + 0.22 : glowIntensity,
      background: `radial-gradient(100% 90% at 50% 0%, ${glow}, transparent 72%)`,
      transition: "all 240ms ease",
    }),
    [glow, glowIntensity, pulse],
  );

  const handleHover = useCallback((color: string, intensity = 0.66) => {
    setGlow(color);
    setGlowIntensity(intensity);
  }, []);

  const handleHoverEnd = useCallback(() => {
    setGlow("rgba(93, 125, 255, 0.15)");
    setGlowIntensity(0.45);
  }, []);

  const handlePulse = useCallback(() => {
    setPulse(true);
    window.setTimeout(() => setPulse(false), 220);
  }, []);

  const playKeyboard = useCallback(() => {
    const now = Date.now();
    if (now - lastKeySound.current < 450) return;
    lastKeySound.current = now;
    void keyboardAudio.current?.play().catch(() => {});
    handleHover("rgba(152, 201, 255, 0.2)", 0.58);
  }, [handleHover]);

  const playMouse = useCallback(() => {
    const now = Date.now();
    if (now - lastMouseSound.current < 450) return;
    lastMouseSound.current = now;
    void mouseAudio.current?.play().catch(() => {});
    handleHover("rgba(152, 201, 255, 0.2)", 0.58);
  }, [handleHover]);

  const phoneScreenStyle = useMemo(
    () => ({
      left: `${PHONE_SCREEN_INSET.leftPct}%`,
      top: `${PHONE_SCREEN_INSET.topPct}%`,
      width: `${PHONE_SCREEN_INSET.widthPct}%`,
      height: `${PHONE_SCREEN_INSET.heightPct}%`,
    }),
    [],
  );

  const spotifyEmbedUrl =
    process.env.NEXT_PUBLIC_SPOTIFY_EMBED_URL ??
    "https://open.spotify.com/embed/playlist/37i9dQZF1DX4dyzvuaRJ0n?utm_source=generator&theme=0";

  return (
    <>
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
        <div className="relative aspect-[1440/1024] w-full overflow-visible rounded-xl border border-white/10 bg-[#0b0d13]">
          <DeskAsset box={deskmat} z={10} src="/assets/deskmat.svg" alt="Desk mat" priority />

          <div className="pointer-events-none absolute inset-0 z-[12] select-none">
            <div className="absolute inset-x-0 top-0 h-[38%] blur-3xl" style={glowStyle} />
          </div>

          <DeskAsset box={screenGlow} z={14} src="/assets/screen-glow.svg" alt="Ambient screen glow" />

          <DeskAsset
            box={macbook}
            z={20}
            src="/assets/macbook pro-longercable.svg"
            alt="MacBook Pro"
            priority
          />

          {stickers.map((s) => (
            <DeskAsset
              key={s.id}
              box={s.box}
              z={32}
              src={s.src}
              alt={s.label}
              ariaLabel={`${s.label} sticker`}
              onHoverStart={() => handleHover(s.glow)}
              onHoverEnd={handleHoverEnd}
              onClick={() => {
                setActiveSticker(s);
                handlePulse();
              }}
            />
          ))}

          <DeskAsset
            box={coffee}
            z={40}
            src="/assets/coffee.svg"
            alt="Coffee cup"
            ariaLabel="Coffee cup"
            onHoverStart={() => handleHover("rgba(255, 210, 170, 0.22)")}
            onHoverEnd={handleHoverEnd}
            onClick={() => {
              setShowCoffee(true);
              handlePulse();
            }}
          />

          <DeskAsset
            box={keyboard}
            z={50}
            src="/assets/magic-keyboard.svg"
            alt="Magic Keyboard"
            ariaLabel="Keyboard (hover for sound)"
            onHoverStart={playKeyboard}
            onHoverEnd={handleHoverEnd}
          />

          <DeskAsset
            box={mouse}
            z={55}
            src="/assets/magic-mouse.svg"
            alt="Magic Mouse"
            ariaLabel="Mouse (hover for sound)"
            onHoverStart={playMouse}
            onHoverEnd={handleHoverEnd}
          />

          <div style={{ position: "absolute", zIndex: 60, ...rectPct(phoneBox) }}>
            <div className="relative h-full w-full">
              <Image
                src="/assets/phone.svg"
                alt="iPhone"
                fill
                priority
                className="pointer-events-none object-contain select-none"
                sizes="(max-width: 1440px) 25vw, 360px"
                draggable={false}
              />
              <div
                className="pointer-events-auto absolute z-[1] overflow-hidden rounded-[1.65rem] bg-black shadow-inner shadow-black/60 ring-1 ring-white/10"
                style={phoneScreenStyle}
              >
                <PhoneMusicScreen embedUrl={spotifyEmbedUrl} />
              </div>
            </div>
          </div>

          <DeskAsset
            box={photobooth}
            z={62}
            src="/assets/photobooth.svg"
            alt="Photo booth strip"
            ariaLabel="Open personal photo gallery"
            onHoverStart={() => handleHover("rgba(255, 246, 206, 0.22)")}
            onHoverEnd={handleHoverEnd}
            onClick={() => {
              setShowGallery(true);
              handlePulse();
            }}
          />
        </div>
      </section>

      {activeSticker && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-black/65 p-4">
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
        <div className="fixed inset-0 z-[100] grid place-items-center bg-black/70 p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-white/15 bg-[#10131b] p-6 shadow-2xl shadow-black/50">
            <div className="mb-3 flex items-start justify-between">
              <h2 className="text-xl font-semibold">Personal gallery</h2>
              <button
                type="button"
                className="rounded px-2 py-1 text-sm text-white/80 hover:bg-white/10"
                onClick={() => setShowGallery(false)}
              >
                Close
              </button>
            </div>
            <p className="text-sm text-white/70">
              Add photos under <code className="text-white/90">public/photos</code> and we can wire a
              lightbox next.
            </p>
          </div>
        </div>
      )}

      {showCoffee && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#10131b] p-6 shadow-2xl shadow-black/50">
            <div className="mb-3 flex items-start justify-between">
              <h2 className="text-xl font-semibold">Coffee</h2>
              <button
                type="button"
                className="rounded px-2 py-1 text-sm text-white/80 hover:bg-white/10"
                onClick={() => setShowCoffee(false)}
              >
                Close
              </button>
            </div>
            <p className="text-sm leading-6 text-white/75">
              Ritual, focus, and the small reset between deep work sessions. Swap this copy for your
              real story anytime.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
