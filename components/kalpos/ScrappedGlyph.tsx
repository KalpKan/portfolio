import type { ScrappedGlyphId } from "@/lib/scrapped";

/*
 * The Trash list's picture slots: one original line drawing per scrapped
 * idea, in the same family as HobbyGlyph (inline SVG, stroke = currentColor,
 * the desk's cyan over the pad grey; no emoji, no brand marks).
 *
 * flashcards: a rounded home-screen widget tile holding a card with a Q and
 *             two answer lines, and a flip arrow curling off its corner.
 * paid-ads:   a widget tile with an ad block (image panel + two text lines)
 *             and a coin with a dollar stroke on its lower right corner.
 * fallback:   a bare dashed widget tile, for entries drawn later or never.
 */

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Drawing({ id }: { id?: ScrappedGlyphId }) {
  switch (id) {
    case "flashcards":
      return (
        <>
          <rect x="2.6" y="2.6" width="20.8" height="20.8" rx="6" {...S} />
          <rect x="6.4" y="6.2" width="13.2" height="8.6" rx="2" {...S} strokeWidth={1.4} />
          <circle cx="11.2" cy="10.4" r="1.9" {...S} strokeWidth={1.3} />
          <path d="M12.6 11.8 l1.5 1.3 M16 9.4 h1.6" {...S} strokeWidth={1.3} />
          <path d="M7 19.4 h6.4 M16.2 17.6 h2.8 m0 0 l-1.3 -1.2 m1.3 1.2 l-1.3 1.2" {...S} strokeWidth={1.4} />
        </>
      );
    case "paid-ads":
      return (
        <>
          <rect x="2.6" y="2.6" width="20.8" height="20.8" rx="6" {...S} />
          <rect x="6.2" y="6.4" width="11" height="6.4" rx="1.6" fill="currentColor" opacity={0.35} />
          <path d="M6.6 16 h7 M6.6 19 h4" {...S} strokeWidth={1.4} />
          <circle cx="18.6" cy="18.2" r="4.6" style={{ fill: "var(--pad)" }} stroke="currentColor" strokeWidth={1.6} />
          <path d="M20.1 16.5 c-0.5 -0.7 -3 -0.9 -3 0.5 c0 1.4 3 0.7 3 2.2 c0 1.4 -2.6 1.3 -3.2 0.4 M18.6 15.4 v0.9 M18.6 20.3 v0.9" {...S} strokeWidth={1.2} />
        </>
      );
    default:
      return (
        <>
          <rect x="3" y="3" width="20" height="20" rx="6" {...S} strokeDasharray="3.2 3" />
          <path d="M9 13 h8 M13 9 v8" {...S} strokeWidth={1.4} opacity={0.6} />
        </>
      );
  }
}

/** One scrapped idea's picture slot. Decorative: the idea's name sits right beside it. */
export default function ScrappedGlyph({ id }: { id?: ScrappedGlyphId }) {
  return (
    <i className="kos-row--icon kos-scrap-glyph" aria-hidden data-glyph={id ?? "fallback"}>
      <svg viewBox="0 0 26 26" focusable="false">
        <Drawing id={id} />
      </svg>
    </i>
  );
}
