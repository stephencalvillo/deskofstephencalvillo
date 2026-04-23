import Image from "next/image";
import type { DeskRect } from "@/data/deskLayout";
import { rectPct } from "@/data/deskLayout";

type DeskAssetProps = {
  box: DeskRect;
  z?: number;
  src: string;
  alt: string;
  priority?: boolean;
  /** When any interaction handler is set, the asset is wrapped in a focusable control. */
  onClick?: () => void;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
  ariaLabel?: string;
};

const interactiveShell =
  "origin-center outline-none transition-transform duration-200 ease-out will-change-transform hover:z-[80] hover:scale-[1.05] hover:shadow-[0_0_28px_rgba(255,255,255,0.14)] focus-visible:z-[80] focus-visible:ring-2 focus-visible:ring-white/55";

export function DeskAsset({
  box,
  z = 1,
  src,
  alt,
  priority,
  onClick,
  onHoverStart,
  onHoverEnd,
  ariaLabel,
}: DeskAssetProps) {
  const position = { ...rectPct(box), zIndex: z, position: "absolute" as const };
  const inner = (
    <div className="pointer-events-none relative h-full w-full">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-contain select-none"
        sizes="(max-width: 1440px) 100vw, 1440px"
        draggable={false}
      />
    </div>
  );

  const interactive = Boolean(onClick || onHoverStart || onHoverEnd);

  if (!interactive) {
    return (
      <div className="select-none" style={position}>
        {inner}
      </div>
    );
  }

  return (
    <button
      type="button"
      aria-label={ariaLabel ?? alt}
      className={`absolute cursor-pointer select-none ${interactiveShell}`}
      style={position}
      onClick={onClick}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
    >
      {inner}
    </button>
  );
}
