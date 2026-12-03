import Image from "next/image";
import type { PhotoSlot } from "@/content/eportfolio-beyond";

/**
 * A photo, or (until Kalp sends one) a soft tinted frame that says what goes
 * there. Never a broken image. `tone` picks one of three tints from the desk's
 * tokens so a row of empty frames still reads as warm, not grey.
 */
export type Tone = "paper" | "sky" | "note";
/** The rotation pages use: mostly quiet, a yellow note now and then. */
export const TONES: readonly Tone[] = ["sky", "paper", "note", "paper"];

export default function PhotoFrame({
  slot,
  aspect,
  sizes,
  tone = "paper",
  className,
  priority,
}: {
  slot: PhotoSlot;
  /** CSS aspect-ratio, e.g. "4 / 5". Omit to fill a grid cell. */
  aspect?: string;
  sizes: string;
  tone?: Tone;
  className?: string;
  priority?: boolean;
}) {
  const style = aspect ? { aspectRatio: aspect } : undefined;
  if (slot.src) {
    return (
      <div className={`ep-photo ${className ?? ""}`} style={style}>
        <Image src={slot.src} alt={slot.alt} fill sizes={sizes} priority={priority} />
      </div>
    );
  }
  return (
    <div className={`ep-photo ep-photo--empty ep-photo--${tone} ${className ?? ""}`} style={style} data-placeholder="">
      <span className="ep-photo-label">{slot.label}</span>
    </div>
  );
}
