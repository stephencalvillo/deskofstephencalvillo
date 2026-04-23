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
 * In-phone music surface inspired by Figma `music-player` (14:4757):
 * gradient shell, large album disc, track meta + progress chrome, Spotify embed for playback.
 */
export function PhoneMusicScreen({ embedUrl }: Props) {
  return (
    <div
      className={`${instrument.className} flex h-full w-full flex-col bg-gradient-to-b from-[#666666] to-black`}
    >
      <div className="flex shrink-0 flex-col items-center pt-[8%] pb-1">
        <div
          className="aspect-square w-[58%] max-w-[200px] shrink-0 rounded-full bg-[#d9d9d9] shadow-[0px_14px_34px_rgba(0,0,0,0.25)] motion-reduce:animate-none animate-spin [animation-duration:10s]"
          aria-hidden
        />
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-2 bg-gradient-to-b from-[#202020] to-black px-[5%] pb-[5%] pt-2 shadow-[0px_-6px_14px_rgba(0,0,0,0.1)]">
        <div className="flex flex-col gap-1 leading-normal">
          <p
            className="text-[clamp(11px,3.2vw,18px)] font-semibold text-white"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            Song name
          </p>
          <p
            className="text-[clamp(9px,2.6vw,14px)] font-medium text-white/80"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            Artist
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex w-full items-center">
            <div className="h-[5px] w-[19px] shrink-0 bg-white" />
            <div className="flex h-[20px] w-[5px] shrink-0 rotate-180 items-center justify-center">
              <div className="h-[20px] w-[5px] bg-gradient-to-t from-white to-[#999999] shadow-[0px_4px_2px_rgba(0,0,0,0.25)] ring-[0.5px] ring-black/50" />
            </div>
            <div className="h-[5px] min-w-0 flex-1 bg-white/50" />
          </div>
          <div className="flex items-center justify-between text-[clamp(8px,2.2vw,12px)] font-medium text-white/80">
            <span style={{ fontVariationSettings: "'wdth' 100" }}>0:07</span>
            <span className="text-right" style={{ fontVariationSettings: "'wdth' 100" }}>
              -4:59
            </span>
          </div>
        </div>

        <div className="relative min-h-[120px] flex-1 overflow-hidden rounded-xl bg-black">
          <iframe
            title="Spotify"
            src={embedUrl}
            className="absolute inset-0 h-full w-full border-0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>

        <div
          className="pointer-events-none flex items-center justify-center gap-8 pb-1 pt-1 opacity-90"
          aria-hidden
        >
          <SkipBackIcon className="h-8 w-8 text-white" />
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1DB954] shadow-lg shadow-black/40">
            <PlayIcon className="ml-0.5 h-6 w-6 text-black" />
          </div>
          <SkipForwardIcon className="h-8 w-8 text-white" />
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
