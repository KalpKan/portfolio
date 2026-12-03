import type { Metadata } from "next";
import { PageHead, Section } from "@/components/eportfolio/parts";
import { CAREERS, COURSE_INFORMED, ELSEWHERE, GOALS, SKILLS } from "@/content/eportfolio";

export const metadata: Metadata = {
  title: "Educational & Career Goals",
  description: "Kalp Kansara's educational and career goals, how Med Sci 4000E shaped them, and the transferable skills from the Clarity project.",
  alternates: { canonical: "/eportfolio/goals" },
};

export default function GoalsPage() {
  return (
    <>
      <PageHead kicker="Educational & career goals · Integration" title="Where I'm going, and what this course adds">
        <p>I&apos;m not certain of every step, but I know the direction. Here is the plan, and how the course is shaping it.</p>
      </PageHead>

      <Section id="goals" label="Current goals" title="My goals right now" index={1}>
        <ul className="ep-list">
          {GOALS.map((g) => (
            <li key={g.slice(0, 24)}>{g}</li>
          ))}
        </ul>
        <h3 className="ep-h3">Careers that interest me</h3>
        <ul className="ep-list">
          {CAREERS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </Section>

      <Section id="informed" label="How the course informed them" title="What Clarity changed about those goals" index={2}>
        <ul className="ep-list">
          {COURSE_INFORMED.map((c) => (
            <li key={c.slice(0, 24)}>{c}</li>
          ))}
        </ul>
      </Section>

      <Section id="skills" label="Transferable skills" title="Skills from the project, with examples" index={3}>
        <dl className="ep-pairs">
          {SKILLS.map((s) => (
            <div key={s.skill}>
              <dt>{s.skill}</dt>
              <dd>
                <p>{s.example}</p>
                <p className="ep-goal">Why it matters for where I&apos;m going: {s.goal}</p>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="elsewhere" label="Beyond this course" title="How it has shaped my other work" index={4}>
        <dl className="ep-pairs">
          {ELSEWHERE.map((e) => (
            <div key={e.where}>
              <dt>{e.where}</dt>
              <dd>
                <p>{e.text}</p>
              </dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
