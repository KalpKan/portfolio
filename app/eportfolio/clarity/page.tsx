import type { Metadata } from "next";
import { ArtifactItem, EpLink, Figure, PageHead, Section } from "@/components/eportfolio/parts";
import { ARTIFACTS, CLARITY, DO_DIFFERENTLY, GAPS, LEARNED, NEXT_STEPS, PLANNED_ARTIFACTS, WENT_WELL } from "@/content/eportfolio";

// The CEL project tab. While Med Sci 4000E is marked this is also where the
// desk's Clarity tile and /projects/clarity land (projects.json `redirect`),
// so it has to stand on its own.

export const metadata: Metadata = {
  title: "CEL Project: Clarity",
  description: "Clarity, Kalp Kansara's Med Sci 4000E community-engaged learning project with Dr. Aaron Fenster at Robarts: the project, the artifacts, what he learned and what he would do differently.",
  alternates: { canonical: "/eportfolio/clarity" },
};

export default function ClarityPage() {
  return (
    <>
      <PageHead kicker="CEL project · Inquiry" title="Clarity: telling a joint bleed from inflammation at the bedside">
        {CLARITY.intro.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </PageHead>

      <Section id="project" label="The project" title="A real partner, a real problem" index={1}>
        <div className="ep-project-media">
          <Figure img={CLARITY.team} sizes="(max-width: 900px) 100vw, 820px" priority />
          {/* eslint-disable-next-line @next/next/no-img-element -- the team's SVG logo, served as is */}
          <img className="ep-logo" src="/eportfolio/clarity-logo.svg" alt="Clarity logo: three coloured arcs around a dot, with the word Clarity" width={580} height={252} />
        </div>
        <dl className="ep-pairs">
          {CLARITY.terms.map((t) => (
            <div key={t.term}>
              <dt>{t.term}</dt>
              <dd>
                <p>{t.text}</p>
              </dd>
            </div>
          ))}
          <div>
            <dt>My role</dt>
            <dd>
              <p>{CLARITY.role}</p>
            </dd>
          </div>
        </dl>
      </Section>

      <Section id="artifacts" label="Artifacts" title="What we've made so far" note="Each one says why it is here and what it shows." index={2} wide>
        <div className="ep-artifacts">
          {ARTIFACTS.map((a, i) => (
            <ArtifactItem key={a.id} a={a} index={i} />
          ))}
        </div>
        <div className="ep-plan">
          <p className="ep-kicker">Coming in the final version</p>
          <ul>
            {PLANNED_ARTIFACTS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="learned" label="What I learned" title="Skills, with the moment I learned each one" index={3}>
        <dl className="ep-pairs">
          {LEARNED.map((l) => (
            <div key={l.skill}>
              <dt>{l.skill}</dt>
              <dd>
                <p>{l.example}</p>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="went-well" label="What went well" title="Two things I'd keep" index={4}>
        <ul className="ep-list">
          {WENT_WELL.map((w) => (
            <li key={w.slice(0, 24)}>{w}</li>
          ))}
        </ul>
      </Section>

      <Section id="again" label="If I did it again" title="What I would do differently" index={5}>
        {DO_DIFFERENTLY.map((d) => (
          <div key={d.heading} className="ep-redo">
            <h3 className="ep-h3">{d.heading}</h3>
            <p className="ep-prose">{d.body}</p>
          </div>
        ))}
      </Section>

      <Section id="gaps" label="Gaps in my knowledge" title="What I still don't know" index={6}>
        <ul className="ep-list">
          {GAPS.map((g) => (
            <li key={g.slice(0, 24)}>{g}</li>
          ))}
        </ul>
      </Section>

      <Section id="next" label="Next steps" title="Where the project goes from here" index={7}>
        <ol className="ep-steps">
          {NEXT_STEPS.map((s) => (
            <li key={s.when}>
              <span className="ep-when">{s.when}</span>
              <span>{s.what}</span>
            </li>
          ))}
        </ol>
        <p className="ep-quiet">
          The full plan is on our <EpLink href="https://clarity-murex-nine.vercel.app">team site</EpLink>.
        </p>
      </Section>
    </>
  );
}
