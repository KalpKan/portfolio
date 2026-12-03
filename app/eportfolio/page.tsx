import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EpLink, Section } from "@/components/eportfolio/parts";
import PhotoFrame, { TONES } from "@/components/eportfolio/PhotoFrame";
import { TEASER_PHOTOS } from "@/content/eportfolio-beyond";
import { ACCOMPLISHMENTS, OUTSIDE_CLASS, PRINCIPLES, PROFILE } from "@/content/eportfolio";

export const metadata: Metadata = {
  title: "Profile",
  alternates: { canonical: "/eportfolio" },
};

export default function ProfilePage() {
  return (
    <>
      <div className="ep-hero ep-rise">
        <header className="ep-head">
          <p className="ep-kicker">Personal profile</p>
          <h1 className="ep-h1">{PROFILE.name}</h1>
          <div className="ep-lede">
            {PROFILE.statement.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <p className="ep-meta">{PROFILE.program}</p>
          <p className="ep-actions">
            <EpLink href={PROFILE.cv.href} className="ep-button ep-button--primary">
              CV (PDF) <span aria-hidden="true">↗</span>
            </EpLink>
            <Link href="/eportfolio/clarity" className="ep-button">
              The Clarity project <span aria-hidden="true">→</span>
            </Link>
          </p>
        </header>
        <figure className="ep-portrait ep-figure">
          <Image src={PROFILE.portrait.src} alt={PROFILE.portrait.alt} sizes="(max-width: 900px) 240px, 300px" placeholder="blur" priority />
        </figure>
      </div>

      <Section id="outside" label="Beyond the classroom" title="Outside class" index={1} wide>
        <div className="ep-strip">
          {TEASER_PHOTOS.map((p, i) => (
            <PhotoFrame key={i} slot={p} tone={TONES[(i + 1) % TONES.length]} aspect="4 / 5" sizes="(max-width: 600px) 50vw, 260px" />
          ))}
        </div>
        <p>
          I volunteer at Hospice Vaughan and at Victoria Hospital in London, I lifeguard and teach swimming, and I tutor. {OUTSIDE_CLASS}
        </p>
        <p className="ep-actions">
          <Link href="/eportfolio/beyond" className="ep-button">
            Beyond the Classroom <span aria-hidden="true">→</span>
          </Link>
        </p>
      </Section>

      <Section id="accomplishments" label="Key accomplishments" title="What I've done so far" index={2}>
        <div className="ep-groups">
          {ACCOMPLISHMENTS.map((g) => (
            <div key={g.heading}>
              <h3>{g.heading}</h3>
              <ul>
                {g.items.map((it) => (
                  <li key={it.title}>
                    <strong>{it.title}</strong>
                    <span>{it.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="cv" label="Curriculum vitae" title="Brief CV" index={3}>
        <div className="ep-cv">
          <EpLink href={PROFILE.cv.href} className="ep-thumb">
            <Image src={PROFILE.cv.preview.src} alt={PROFILE.cv.preview.alt} sizes="200px" placeholder="blur" />
          </EpLink>
          <div>
            <p>
              My education, research, work, projects, volunteering and skills. {PROFILE.cv.note}
            </p>
            <p className="ep-actions">
              <EpLink href={PROFILE.cv.href} className="ep-button">
                Open the CV <span aria-hidden="true">↗</span>
              </EpLink>
            </p>
          </div>
        </div>
      </Section>

      <Section id="principles" label="How this portfolio works" title="Inquiry, reflection, integration" index={4}>
        <p>
          The portfolio is built around the three ideas the course guidebook asks for (Eynon &amp; Gambino, 2017; Western University, 2026). Each one has its own tab.
        </p>
        <ul className="ep-principles">
          {PRINCIPLES.map((p) => (
            <li key={p.name}>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <Link href={p.href}>{p.where} →</Link>
            </li>
          ))}
        </ul>
      </Section>

    </>
  );
}
