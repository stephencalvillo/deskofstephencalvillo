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
  rotateDeg?: number;
  transformOrigin?: string;
  /** Default subtle hover scale paired with `[data-desk-lift]` shadow. */
  hoverScaleClass?: string;
};

const interactiveShell =
  "outline-none transition-transform duration-200 ease-out will-change-transform hover:z-[80] focus-visible:z-[80] focus-visible:ring-2 focus-visible:ring-white/35";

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
  rotateDeg = 0,
  transformOrigin = "50% 50%",
  hoverScaleClass = "hover:scale-[1.02]",
}: DeskAssetProps) {
  const position = {
    ...rectPct(box),
    zIndex: z,
    position: "absolute" as const,
    transform: rotateDeg ? `rotate(${rotateDeg}deg)` : undefined,
    transformOrigin,
  };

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
      data-desk-lift
      aria-label={ariaLabel ?? alt}
      className={`absolute cursor-pointer select-none ${interactiveShell} ${hoverScaleClass}`}
      style={position}
      onClick={onClick}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
    >
      {inner}
    </button>
  );
}
