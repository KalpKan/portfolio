import type { HobbyGlyphId } from "@/lib/site";

/*
 * The hobby drawings (2026-09-21, "start populating hobbies"): one original
 * line drawing per hobby, never an emoji and never a borrowed asset, on a
 * 26 × 26 grid. Since 2026-12-08 they are drawn large on each hobby's own
 * colour as the Hobbies pinboard's picture until Kalp adds a real photo
 * (HobbyArt below), so the board reads as one family with the Trash basket
 * and the Contact envelope: drawn, not iconography from a set.
 *
 * Swimming: a head over a windmilling arm with two water lines under it.
 * Tennis:   a strung racket at an angle with the ball leaving it.
 * Sim racing: a wheel seen head-on, flat-bottomed, with a hub and three spokes.
 * Clash Royale: a crown of three points on a band (the trophy road's mark,
 *               drawn here from scratch: no Supercell art is used).
 * Reselling: a price tag with its eyelet and a fold, hanging from a thread.
 */

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function HobbyDrawing({ id }: { id: HobbyGlyphId }) {
  switch (id) {
    case "swimming":
      return (
        <>
          <circle cx="8.6" cy="7.4" r="2.9" fill="currentColor" />
          <path d="M3.4 16.2 L9.6 12.4 L14.2 14.6 L19.4 9.2" {...S} />
          <path d="M2.4 20.2 q3 -1.9 6 0 t6 0 t6 0" {...S} strokeWidth={1.6} />
          <path d="M2.4 23.8 q3 -1.9 6 0 t6 0 t6 0" {...S} strokeWidth={1.4} opacity={0.55} />
        </>
      );
    case "tennis":
      return (
        <>
          {/* head and strings share the rotation, so no string runs outside the frame */}
          <g transform="rotate(-34 10.6 10.2)">
            <ellipse cx="10.6" cy="10.2" rx="6.3" ry="7.4" {...S} />
            <path d="M10.6 3.4 v13.6 M4.5 10.2 h12.2" {...S} strokeWidth={1} opacity={0.55} />
          </g>
          {/* the throat and handle continue along the head's long axis */}
          <path d="M14.8 16.4 L19.3 23" {...S} />
          <circle cx="20.7" cy="7.2" r="2.5" {...S} strokeWidth={1.5} />
        </>
      );
    case "sim-racing":
      return (
        <>
          <path d="M13 2.6 a10.4 10.4 0 1 1 -0.001 0 Z" {...S} />
          <path d="M3.2 10.4 h19.6" {...S} strokeWidth={1.5} />
          <circle cx="13" cy="13.6" r="2.6" {...S} strokeWidth={1.5} />
          <path d="M13 16.2 v6.8 M10.5 11 L5.4 7.2 M15.5 11 L20.6 7.2" {...S} strokeWidth={1.5} />
        </>
      );
    case "clash-royale":
      return (
        <>
          <path d="M3.6 18.4 L2.4 6.6 L8 11.4 L13 4.4 L18 11.4 L23.6 6.6 L22.4 18.4 Z" {...S} />
          <path d="M4.4 21.8 h17.2" {...S} />
          <circle cx="13" cy="14.2" r="1.5" fill="currentColor" />
        </>
      );
    case "reselling":
      return (
        <>
          <path d="M12.4 2.8 L23.2 13.6 a2.2 2.2 0 0 1 0 3.1 l-6.5 6.5 a2.2 2.2 0 0 1 -3.1 0 L2.8 12.4 V4.6 a1.8 1.8 0 0 1 1.8 -1.8 Z" {...S} />
          <circle cx="8.2" cy="8.2" r="2.1" {...S} strokeWidth={1.5} />
          <path d="M13.8 17.4 L17.8 13.4" {...S} strokeWidth={1.4} opacity={0.6} />
        </>
      );
  }
}

/**
 * The ground under each large drawing: a little of the place the hobby happens,
 * drawn in the same line idiom on a 4:3 grid (120 × 90). The pool's lane ropes,
 * the court's lines from above, a chequered band, a price tag's stitched edge
 * and barcode. Clash Royale has a real picture, so it keeps the plain
 * watermark if its photo is ever removed.
 */
function Scenery({ id }: { id: HobbyGlyphId }) {
  const line = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  switch (id) {
    case "swimming": {
      const floats = (y: number) =>
        Array.from({ length: 21 }, (_, i) => <circle key={`${y}-${i}`} cx={i * 6 + 1} cy={y} r={1.5} fill="currentColor" />);
      return (
        <g opacity={0.32}>
          {floats(14)}
          {floats(78)}
          <path d="M0 34 h120 M0 58 h120" {...line} strokeWidth={0.6} opacity={0.6} />
        </g>
      );
    }
    case "tennis":
      return (
        <g {...line} strokeWidth={0.9} opacity={0.26}>
          <rect x="10" y="-6" width="100" height="102" />
          <path d="M24 -6 V96 M96 -6 V96 M24 22 H96 M24 68 H96 M60 22 V68" />
          <path d="M6 45 H114" strokeDasharray="2 2" strokeWidth={1.2} />
        </g>
      );
    case "sim-racing":
      return (
        <g fill="currentColor">
          <g opacity={0.85}>
            {Array.from({ length: 40 }, (_, i) => (
              <rect key={i} x={(i % 20) * 6} y={78 + Math.floor(i / 20) * 6} width={6} height={6} opacity={(i + Math.floor(i / 20)) % 2 ? 0 : 1} />
            ))}
          </g>
          <path d="M-4 66 C 30 60, 52 22, 124 18" {...line} strokeWidth={0.8} strokeDasharray="3 3" opacity={0.35} />
        </g>
      );
    case "reselling":
      return (
        <g opacity={0.34}>
          <rect x="5" y="5" width="110" height="80" rx="4" {...line} strokeWidth={0.8} strokeDasharray="2.5 2.5" />
          <g fill="currentColor">
            {[0, 2, 3, 5, 8, 9, 11, 14, 15, 17, 19, 20, 23].map((x, i) => (
              <rect key={x} x={86 + x} y={64} width={i % 3 === 0 ? 1.6 : 0.8} height={14} />
            ))}
          </g>
        </g>
      );
    default:
      return null;
  }
}

/**
 * The picture a hobby card shows until Kalp adds a real photo (2026-12-08):
 * the same drawing, large, on the hobby's own colour over a little of its
 * scenery (or, for a hobby with no scenery, a much bigger copy bleeding off
 * the corner). Decorative only: the card's name and line carry the meaning,
 * so it is hidden from assistive tech.
 */
export function HobbyArt({ id }: { id: HobbyGlyphId }) {
  return (
    <span className={`kos-hobby-art kos-hobby-art--${id}`} aria-hidden>
      {id === "clash-royale" ? (
        <svg className="kos-hobby-art-ghost" viewBox="0 0 26 26" focusable="false">
          <HobbyDrawing id={id} />
        </svg>
      ) : (
        <svg className="kos-hobby-art-scene" viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice" focusable="false">
          <Scenery id={id} />
        </svg>
      )}
      <svg className="kos-hobby-art-mark" viewBox="0 0 26 26" focusable="false">
        <HobbyDrawing id={id} />
      </svg>
    </span>
  );
}
