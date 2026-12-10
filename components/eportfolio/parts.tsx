import Image from "next/image";
import type { ReactNode } from "react";
import type { Artifact, Img } from "@/content/eportfolio";

/*
  The ePortfolio's few building blocks. Structure is carried by hairline rules
  and a two-column index (a mono label on the left, the reading column on the
  right), not by cards: DESIGN.md "ePortfolio".
*/

/** Page opener: kicker (mono), serif title, lede. `--i` staggers the rise. */
export function PageHead({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <header className="ep-head ep-rise">
      <p className="ep-kicker">{kicker}</p>
      <h1 className="ep-h1">{title}</h1>
      {children ? <div className="ep-lede">{children}</div> : null}
    </header>
  );
}

/** One section: label column + content column; `id` doubles as the anchor. */
export function Section({
  id,
  label,
  title,
  note,
  children,
  index = 1,
  wide = false,
}: {
  id: string;
  label: string;
  title: string;
  note?: string;
  children: ReactNode;
  index?: number;
  /** Label above instead of beside: the artifacts need the full width. */
  wide?: boolean;
}) {
  return (
    <section id={id} className={`ep-section${wide ? " ep-section--wide" : ""} ep-rise`} style={{ ["--i" as string]: index }} aria-labelledby={`${id}-h`}>
      <div className="ep-section-label">
        <p className="ep-kicker">{label}</p>
        {note ? <p className="ep-note">{note}</p> : null}
      </div>
      <div className="ep-section-body">
        <h2 id={`${id}-h`} className="ep-h2">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

export function Figure({ img, sizes, className, priority }: { img: Img; sizes: string; className?: string; priority?: boolean }) {
  return (
    <figure className={`ep-figure ${className ?? ""}`}>
      <Image src={img.src} alt={img.alt} sizes={sizes} placeholder="blur" priority={priority} />
      {img.caption ? <figcaption>{img.caption}</figcaption> : null}
    </figure>
  );
}

function external(href: string) {
  return /^https?:\/\//.test(href);
}

/** A link that opens files and other sites in a new tab and says so. */
export function EpLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const out = external(href) || href.endsWith(".pdf");
  return (
    <a href={href} className={className} {...(out ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
      {out ? <span className="ep-sr"> (opens in a new tab)</span> : null}
    </a>
  );
}

/** One artifact: picture, format line, title, why it is here, what it shows, links. */
export function ArtifactItem({ a, index }: { a: Artifact; index: number }) {
  // A page (CV, summary, infographic) is tall: shown narrower than a screenshot.
  const page = typeof a.image.src === "object" && a.image.src.height > a.image.src.width;
  return (
    <article className="ep-artifact" id={a.id} aria-labelledby={`${a.id}-h`}>
      <div className="ep-artifact-media">
        <Figure img={a.image} className={page ? "ep-figure--page" : undefined} sizes="(max-width: 900px) 100vw, 440px" />
        {a.more?.length ? (
          <div className="ep-artifact-more">
            {a.more.map((m) => (
              <Figure key={m.alt} img={m} sizes="(max-width: 900px) 50vw, 210px" />
            ))}
          </div>
        ) : null}
      </div>
      <div className="ep-artifact-text">
        <p className="ep-kicker">
          <span className="ep-num">{String(index + 1).padStart(2, "0")}</span> {a.format} · {a.date}
        </p>
        <h3 id={`${a.id}-h`} className="ep-h3">
          {a.title}
        </h3>
        <dl className="ep-dl">
          <dt>Why it&apos;s here</dt>
          <dd>{a.why}</dd>
          <dt>What it shows</dt>
          <dd>{a.shows}</dd>
        </dl>
        {a.teamPreview ? <p className="ep-team-note">{a.teamPreview}</p> : null}
        {a.links.length ? (
          <p className="ep-actions">
            {a.links.map((l) => (
              <EpLink key={l.href} href={l.href} className="ep-button">
                {l.label} <span aria-hidden="true">{external(l.href) || l.href.endsWith(".pdf") ? "↗" : "→"}</span>
              </EpLink>
            ))}
          </p>
        ) : null}
        <p className="ep-cite">({a.cite})</p>
      </div>
    </article>
  );
}
