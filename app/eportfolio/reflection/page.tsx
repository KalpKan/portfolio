import type { Metadata } from "next";
import Image from "next/image";
import { EpLink, PageHead, Section } from "@/components/eportfolio/parts";
import { PHILOSOPHY, SHOWCASE } from "@/content/eportfolio";

export const metadata: Metadata = {
  title: "Learning & Reflection",
  description: "Kalp Kansara's learning philosophy and the reflections he showcases from Med Sci 4000E.",
  alternates: { canonical: "/eportfolio/reflection" },
};

export default function ReflectionPage() {
  return (
    <>
      <PageHead kicker="Learning & reflection · Reflection" title="How I learn, and what this year has changed">
        <p>
          My learning philosophy, in point form for now, and the reflections from the course that show my thinking changing. The final version
          turns the points into a short essay.
        </p>
      </PageHead>

      <Section id="philosophy" label="Learning philosophy" title="My learning philosophy" note="Outline. Prompts from Wells (n.d.)." index={1}>
        <dl className="ep-pairs">
          {PHILOSOPHY.map((g) => (
            <div key={g.prompt}>
              <dt>{g.prompt}</dt>
              <dd>
                <ul className="ep-list">
                  {g.points.map((pt) => (
                    <li key={pt.slice(0, 24)}>{pt}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="showcase" label="Showcased reflections" title="Two reflections, and why I chose them" index={2}>
        {SHOWCASE.map((r) => (
          <article key={r.title} className={`ep-showcase${r.image ? "" : " ep-showcase--plain"}`} aria-label={r.title}>
            {r.image && r.href ? (
              <EpLink href={r.href} className="ep-thumb">
                <Image src={r.image.src} alt={r.image.alt} sizes="200px" placeholder="blur" />
              </EpLink>
            ) : null}
            <div>
              <p className="ep-kicker">{r.when}</p>
              <h3 className="ep-h3">{r.title}</h3>
              <dl className="ep-dl">
                <dt>Why I chose it</dt>
                <dd>{r.why}</dd>
                <dt>How my thinking has moved since</dt>
                <dd>{r.growth}</dd>
              </dl>
              {r.href ? (
                <p className="ep-actions">
                  <EpLink href={r.href} className="ep-button">
                    Open the reflection <span aria-hidden="true">↗</span>
                  </EpLink>
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </Section>
    </>
  );
}
