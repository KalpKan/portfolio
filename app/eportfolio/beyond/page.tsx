import type { Metadata } from "next";
import PhotoFrame, { TONES } from "@/components/eportfolio/PhotoFrame";
import { EpLink, PageHead, Section } from "@/components/eportfolio/parts";
import {
  HEADPHONES,
  HERO_LEDE,
  HERO_LINE,
  HERO_PHOTOS,
  HOBBIES,
  MADE_FOR_PEOPLE,
  SHELF,
  SHELF_LINE,
  SHOWING_UP,
  filled,
} from "@/content/eportfolio-beyond";
import type { Book } from "@/lib/site";

// Beyond the Classroom: photo-led and personal. Words and photo slots live in
// content/eportfolio-beyond.ts (how to add photos is at the top of that file).

export const metadata: Metadata = {
  title: "Beyond the Classroom",
  description: "Kalp Kansara outside class: swimming, tennis, sim racing, Clash Royale, reselling, volunteering, teaching, and the things he builds for friends.",
  alternates: { canonical: "/eportfolio/beyond" },
};

const tone = (i: number) => TONES[i % TONES.length];

function Shelf({ title, books }: { title: string; books: readonly Book[] }) {
  if (!books.length) return null;
  return (
    <div className="ep-shelf">
      <h3 className="ep-shelf-title">{title}</h3>
      <ul className="ep-shelf-row">
        {books.map((b) => (
          <li key={b.title}>
            <EpLink href={b.url} className="ep-book">
              {/* eslint-disable-next-line @next/next/no-img-element -- small fixed-size jackets, already optimised JPEGs */}
              <img src={b.cover} alt={`${b.title} book cover`} width={120} height={180} loading="lazy" />
              <span className="ep-book-title">{b.title}</span>
              <span className="ep-book-meta">
                {b.authors}
                {b.note ? ` · ${b.note}` : ""}
              </span>
            </EpLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function BeyondPage() {
  return (
    <>
      <PageHead kicker="Beyond the classroom" title="More than school and career goals">
        <p>{HERO_LEDE}</p>
      </PageHead>

      <div className="ep-collage ep-rise" style={{ ["--i" as string]: 1 }}>
        {HERO_PHOTOS.map((p, i) => (
          <PhotoFrame
            key={i}
            slot={p}
            tone={tone(i)}
            className={`ep-collage-${"abcdef"[i]}`}
            sizes={i === 0 ? "(max-width: 600px) 100vw, 560px" : "(max-width: 600px) 50vw, 280px"}
            priority={i < 2}
          />
        ))}
        {filled(HERO_LINE) ? <p className="ep-collage-line">{HERO_LINE}</p> : null}
      </div>

      <Section id="fun" label="Hobbies" title="What I do for fun" index={2} wide>
        <ul className="ep-hobbies">
          {HOBBIES.map((h, i) => (
            <li key={h.name} className="ep-hobby">
              <PhotoFrame slot={h.photo} tone={tone(i + 1)} aspect="4 / 5" sizes="(max-width: 600px) 50vw, (max-width: 900px) 33vw, 200px" />
              <h3 className="ep-h3">{h.name}</h3>
              <p>{h.line}</p>
              {filled(h.shows) ? <p className="ep-shows">{h.shows}</p> : null}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="made" label="Projects" title="Things I've made for people I care about" index={3} wide>
        <ul className="ep-made">
          {MADE_FOR_PEOPLE.map((m) => (
            <li key={m.slug}>
              <EpLink href={m.href} className="ep-made-link">
                <PhotoFrame slot={m.photo.src ? m.photo : m.image} caption={Boolean(m.photo.src)} aspect="4 / 3" sizes="(max-width: 900px) 100vw, 360px" />
                <span className="ep-made-name">{m.name}</span>
              </EpLink>
              <p>{m.tagline}</p>
              <p className="ep-quiet">
                <EpLink href={m.href}>
                  {m.linkLabel} <span aria-hidden="true">{m.href.startsWith("http") ? "↗" : "→"}</span>
                </EpLink>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="people" label="Volunteering and teaching" title="Showing up for people" index={4} wide>
        <ul className="ep-people">
          {SHOWING_UP.map(({ entry, photo }, i) => (
            <li key={entry.slug}>
              <PhotoFrame slot={photo} tone={tone(i + 2)} aspect="2 / 1" sizes="(max-width: 900px) 100vw, 520px" />
              <h3 className="ep-h3">{entry.title}</h3>
              <p className="ep-kicker">
                {entry.role}
                {entry.dates ? ` · ${entry.dates}` : ""}
              </p>
              <p>{entry.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="shelf" label="Books and music" title="On my shelf and in my headphones" index={5} wide>
        {filled(SHELF_LINE) ? <p className="ep-lede">{SHELF_LINE}</p> : null}
        <div className="ep-shelves">
          <Shelf title="Reading now" books={SHELF.reading} />
          <Shelf title="Recently read" books={SHELF.recentlyRead} />
          <Shelf title="Favourites" books={SHELF.favourites} />
        </div>
        <div className="ep-shelf">
          <h3 className="ep-shelf-title">On repeat</h3>
          <ul className="ep-tracks">
            {HEADPHONES.map((t) => {
              const inner = (
                <>
                  {t.cover ? (
                    // eslint-disable-next-line @next/next/no-img-element -- small square artwork, already optimised
                    <img src={t.cover} alt={`${t.title} single artwork`} width={96} height={96} loading="lazy" />
                  ) : null}
                  <span>
                    <span className="ep-book-title">{t.title}</span>
                    <span className="ep-book-meta">{t.artist}</span>
                  </span>
                </>
              );
              return (
                <li key={t.title}>
                  {t.spotifyUrl ? (
                    <EpLink href={t.spotifyUrl} className="ep-track">
                      {inner}
                    </EpLink>
                  ) : (
                    <span className="ep-track">{inner}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </Section>
    </>
  );
}
