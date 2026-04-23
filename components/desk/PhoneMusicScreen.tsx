"use client";

import { Instrument_Sans } from "next/font/google";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

type Props = {
  embedUrl: string;
};

/**
 * Figma-inspired `music-player` (14:4757), constrained to the phone glass area — fills width/height.
 */
export function PhoneMusicScreen({ embedUrl }: Props) {
  return (
    <div
      className={`${instrument.className} flex h-full min-h-0 w-full flex-col overflow-hidden bg-gradient-to-b from-[#666666] to-black`}
    >
      <div className="flex shrink-0 flex-col items-center pt-[5%] pb-1">
        <div
          className="aspect-square w-[42%] max-w-[120px] shrink-0 rounded-full bg-[#d9d9d9] shadow-[0px_10px_24px_rgba(0,0,0,0.28)] motion-reduce:animate-none animate-spin [animation-duration:10s]"
          aria-hidden
        />
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-1.5 bg-gradient-to-b from-[#202020] to-black px-[4%] pb-[3%] pt-1.5 shadow-[0px_-6px_14px_rgba(0,0,0,0.1)]">
        <div className="flex shrink-0 flex-col gap-0.5 leading-tight">
          <p
            className="truncate text-[clamp(9px,2.8vw,14px)] font-semibold text-white"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            Song name
          </p>
          <p
            className="truncate text-[clamp(8px,2.2vw,11px)] font-medium text-white/75"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            Artist
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-0.5">
          <div className="flex w-full items-center">
            <div className="h-[4px] w-[14px] shrink-0 bg-white" />
            <div className="flex h-[16px] w-[4px] shrink-0 rotate-180 items-center justify-center">
              <div className="h-[16px] w-[4px] bg-gradient-to-t from-white to-[#999999] shadow-[0px_3px_2px_rgba(0,0,0,0.25)] ring-[0.5px] ring-black/50" />
            </div>
            <div className="h-[4px] min-w-0 flex-1 bg-white/50" />
          </div>
          <div className="flex items-center justify-between text-[clamp(7px,2vw,10px)] font-medium text-white/70">
            <span style={{ fontVariationSettings: "'wdth' 100" }}>0:07</span>
            <span className="text-right" style={{ fontVariationSettings: "'wdth' 100" }}>
              -4:59
            </span>
          </div>
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden rounded-lg bg-black">
          <iframe
            title="Spotify"
            src={embedUrl}
            className="absolute inset-0 h-full w-full border-0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>

        <div
          className="pointer-events-none flex shrink-0 items-center justify-center gap-6 pb-0.5 pt-0.5 opacity-85"
          aria-hidden
        >
          <SkipBackIcon className="h-6 w-6 text-white" />
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1DB954] shadow-md shadow-black/40">
            <PlayIcon className="ml-0.5 h-5 w-5 text-black" />
          </div>
          <SkipForwardIcon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function SkipBackIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6 6h2v12H6V6zm11 0-9 6 9 6V6z" />
    </svg>
  );
}

function SkipForwardIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16 18h2V6h-2v12zM6 6v12l9-6-9-6z" />
    </svg>
  );
}
