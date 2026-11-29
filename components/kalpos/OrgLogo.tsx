/*
 * A real organization logo on a plain white tile (2026-11-29). Logos are designed
 * for white, so the tile is white in light AND dark appearance (--logo-tile) with
 * a hairline ring so it still reads on a dark ground. Used only to identify where
 * Kalp volunteered / worked / researched. Same 48 px box as .kos-research-glyph;
 * rows without a `logo` keep their drawn glyph.
 */
export default function OrgLogo({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="kos-research-glyph kos-logo-tile">
      {/* eslint-disable-next-line @next/next/no-img-element -- a fixed 48 px tile, self-hosted file, no need for next/image */}
      <img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} />
    </span>
  );
}
