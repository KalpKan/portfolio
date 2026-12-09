import type { CSSProperties } from "react";
import type { Hobby } from "@/lib/site";
import { HobbyArt } from "../HobbyGlyph";

/*
 * The Hobbies folder as a pinboard (2026-12-08, Kalp: "It literally has
 * nothing eye catching in there. Make it look better, maybe put some actual
 * pictures"). Each hobby is a print pinned at a slight angle: a real photo when
 * `photo` is set, otherwise the hobby's drawing large on its own colour. Facts
 * from `stats` sit on the picture as stickers; the name, Kalp's line, the
 * optional link and his optional `more` line are written under it. Hover or
 * focus inside straightens and lifts a card (CSS; none under reduced motion).
 * The first two cards are the large row on the desk (CSS grid), the rest sit
 * three across. An empty list keeps the old empty state, so the window never
 * lies.
 */

/** A fixed, hand-feel tilt per position, so the board looks pinned, not generated. */
const TILT = [-1.6, 1.3, 1.8, -1.1, 0.9, -1.8, 1.4];

export default function HobbiesWindow({ hobbies = [] }: { hobbies?: readonly Hobby[] }) {
  if (hobbies.length === 0) {
    return (
      <div className="kos-body">
        <p className="kos-muted">Nothing filed yet.</p>
      </div>
    );
  }
  return (
    <div className="kos-body kos-hobbies-body">
      <ul className="kos-hobbies">
        {hobbies.map((h, i) => (
          <li
            key={h.slug}
            className={`kos-print${h.photo ? " kos-print--photo" : ""}`}
            style={{ "--tilt": `${TILT[i % TILT.length]}deg` } as CSSProperties}
          >
            <div className="kos-print-pic">
              {h.photo ? (
                // eslint-disable-next-line @next/next/no-img-element -- a 960 px rendition made for the print by scripts/hobby-photos.mjs; no optimiser round trip
                <img src={h.photo.src} alt={h.photo.alt} loading="lazy" decoding="async" />
              ) : (
                <HobbyArt id={h.slug} />
              )}
              {h.stats?.length ? (
                <span className="kos-stickers">
                  {h.stats.map((s) => (
                    <span key={s} className="kos-sticker">
                      {s}
                    </span>
                  ))}
                </span>
              ) : null}
            </div>
            <div className="kos-print-caption">
              <b>{h.name}</b>
              <small>{h.line}</small>
              {h.more ? <small className="kos-print-more">{h.more}</small> : null}
              {h.link ? (
                <a
                  className="kos-print-link"
                  href={h.link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${h.link.label} (opens in a new tab)`}
                >
                  {h.link.label}
                  <svg viewBox="0 0 10 10" width="9" height="9" aria-hidden focusable="false">
                    <path d="M2.5 7.5 L7.5 2.5 M3.6 2.5 H7.5 V6.4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
