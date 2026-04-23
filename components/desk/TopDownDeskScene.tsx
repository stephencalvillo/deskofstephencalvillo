"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  coffee,
  deskmat,
  keyboard,
  mouse,
  phone,
  PHONE_SCREEN_INSET_SVG,
  photobooth,
  rectPct,
  screenGlow,
  stickers,
  type AngledRect,
  type DeskRect,
  type StickerDef,
} from "@/data/deskLayout";
import { DeskAsset } from "@/components/desk/DeskAsset";
import { LaptopWithStickers } from "@/components/desk/LaptopWithStickers";
import { PhoneMusicScreen } from "@/components/desk/PhoneMusicScreen";

function pickBox(a: AngledRect): DeskRect {
  return { x: a.x, y: a.y, w: a.w, h: a.h };
}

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
      left: `${PHONE_SCREEN_INSET_SVG.leftPct}%`,
      top: `${PHONE_SCREEN_INSET_SVG.topPct}%`,
      width: `${PHONE_SCREEN_INSET_SVG.widthPct}%`,
      height: `${PHONE_SCREEN_INSET_SVG.heightPct}%`,
      borderRadius: "13.5%",
    }),
    [],
  );

  const spotifyEmbedUrl =
    process.env.NEXT_PUBLIC_SPOTIFY_EMBED_URL ??
    "https://open.spotify.com/embed/playlist/37i9dQZF1DX4dyzvuaRJ0n?utm_source=generator&theme=0";

  const phoneStyle = {
    position: "absolute" as const,
    zIndex: 60,
    ...rectPct(pickBox(phone)),
    transform: phone.rotateDeg ? `rotate(${phone.rotateDeg}deg)` : undefined,
    transformOrigin: phone.transformOrigin ?? "50% 50%",
  };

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

      <section className="mx-auto flex w-full max-w-[1440px] overflow-x-visible overflow-y-visible px-2 pt-16 pb-6">
        <div className="relative aspect-[1440/1024] w-full overflow-visible rounded-xl border border-white/10 bg-[#0b0d13]">
          <DeskAsset box={deskmat} z={10} src="/assets/deskmat.svg" alt="Desk mat" priority />

          <div className="pointer-events-none absolute inset-0 z-[12] select-none">
            <div className="absolute inset-x-0 top-0 h-[38%] blur-3xl" style={glowStyle} />
          </div>

          <DeskAsset box={screenGlow} z={14} src="/assets/screen-glow.svg" alt="Ambient screen glow" />

          <LaptopWithStickers
            stickers={stickers}
            onStickerHoverStart={handleHover}
            onStickerHoverEnd={handleHoverEnd}
            onStickerClick={(s) => {
              setActiveSticker(s);
              handlePulse();
            }}
          />

          <DeskAsset
            box={pickBox(coffee)}
            z={40}
            src="/assets/coffee.svg"
            alt="Coffee cup"
            ariaLabel="Coffee cup"
            rotateDeg={coffee.rotateDeg}
            transformOrigin={coffee.transformOrigin}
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

          <div style={phoneStyle}>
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
                className="pointer-events-auto absolute z-[1] overflow-hidden bg-[#1a1a1a] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
                style={phoneScreenStyle}
              >
                <PhoneMusicScreen embedUrl={spotifyEmbedUrl} />
              </div>
            </div>
          </div>

          <DeskAsset
            box={pickBox(photobooth)}
            z={62}
            src="/assets/photobooth.svg"
            alt="Photo booth strip"
            ariaLabel="Open personal photo gallery"
            rotateDeg={photobooth.rotateDeg}
            transformOrigin={photobooth.transformOrigin}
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
