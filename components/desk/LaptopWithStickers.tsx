"use client";

import Image from "next/image";
import type { StickerDef } from "@/data/deskLayout";
import { macbook, rectPct, rectRelativePct } from "@/data/deskLayout";

type Props = {
  stickers: StickerDef[];
  onStickerHoverStart: (glow: string) => void;
  onStickerHoverEnd: () => void;
  onStickerClick: (s: StickerDef) => void;
};

/**
 * MacBook + stickers share one coordinate system so they stay locked while the scene scales.
 * Each sticker remains its own button for interaction.
 */
export function LaptopWithStickers({
  stickers,
  onStickerHoverStart,
  onStickerHoverEnd,
  onStickerClick,
}: Props) {
  const frame = { ...rectPct(macbook), position: "absolute" as const, zIndex: 22 };

  return (
    <div className="select-none" style={frame}>
      <div className="relative h-full w-full">
        <Image
          src="/assets/macbook pro-longercable.svg"
          alt="MacBook Pro"
          fill
          priority
          className="pointer-events-none object-contain"
          sizes="(max-width: 1440px) 70vw, 1000px"
          draggable={false}
        />

        {stickers.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-label={`${s.label} sticker`}
            data-desk-lift
            className="absolute cursor-pointer outline-none transition-transform duration-200 ease-out will-change-transform hover:z-[40] hover:scale-[1.03] focus-visible:z-[40] focus-visible:ring-2 focus-visible:ring-white/45"
            style={{
              ...rectRelativePct(s.box, macbook),
              position: "absolute",
            }}
            onMouseEnter={() => onStickerHoverStart(s.glow)}
            onMouseLeave={onStickerHoverEnd}
            onClick={() => onStickerClick(s)}
          >
            <span className="relative block h-full w-full">
              <Image
                src={s.src}
                alt=""
                aria-hidden
                fill
                className="object-contain"
                sizes="(max-width: 1440px) 12vw, 160px"
                draggable={false}
              />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
