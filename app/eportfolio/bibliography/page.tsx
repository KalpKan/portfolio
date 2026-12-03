import type { Metadata } from "next";
import { EpLink, PageHead, Section } from "@/components/eportfolio/parts";
import { IMAGE_NOTE, REFERENCES } from "@/content/eportfolio";

export const metadata: Metadata = {
  title: "Bibliography",
  description: "APA references for the information and images in Kalp Kansara's Med Sci 4000E ePortfolio.",
  alternates: { canonical: "/eportfolio/bibliography" },
};

export default function BibliographyPage() {
  return (
    <>
      <PageHead kicker="Bibliography · APA 7" title="Works cited">
        <p>Every source of information and every image used in this portfolio.</p>
      </PageHead>

      <Section id="references" label="References" title="References" index={1}>
        <ul className="ep-refs">
          {REFERENCES.map((r) => (
            <li key={r.key}>
              {/* fixed strings from content/eportfolio.ts, <em> and entities only (tested) */}
              <span dangerouslySetInnerHTML={{ __html: r.html }} />
              {r.href ? (
                <>
                  {" "}
                  {r.href.startsWith("/") ? (
                    <>
                      [<EpLink href={r.href}>PDF</EpLink>]
                    </>
                  ) : (
                    <EpLink href={r.href}>{r.href}</EpLink>
                  )}
                </>
              ) : null}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="images" label="A note on images" title="Images" index={2}>
        <p>{IMAGE_NOTE}</p>
      </Section>
    </>
  );
}
