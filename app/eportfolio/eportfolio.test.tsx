import { describe, it, expect, vi } from "vitest";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";

// The ePortfolio (kalpkan.com/eportfolio), Med Sci 4000E: every tab renders
// with the sections the guidebook asks for, the nav reaches every tab, and
// every artifact link points at a file that is really in public/.

// Vite hands tests a URL string for a static image import (Next hands the app
// StaticImageData with its size), so next/image is a plain <img> here.
vi.mock("next/image", () => ({
  default: ({ src, alt }: { src: string | { src: string }; alt: string }) => (
    // eslint-disable-next-line @next/next/no-img-element -- test stand-in for next/image
    <img src={typeof src === "string" ? src : src.src} alt={alt} />
  ),
}));

let pathname = "/eportfolio";
vi.mock("next/navigation", async (orig) => ({
  ...(await orig<typeof import("next/navigation")>()),
  usePathname: () => pathname,
}));

import Layout from "./layout";
import ProfilePage from "./page";
import ClarityPage from "./clarity/page";
import ReflectionPage from "./reflection/page";
import GoalsPage from "./goals/page";
import BibliographyPage from "./bibliography/page";
import BeyondPage from "./beyond/page";
import EpNav, { isCurrent } from "@/components/eportfolio/EpNav";
import { loadProjects } from "@/lib/projects";
import { ARTIFACTS, REFERENCES, TABS, PROFILE, SHOWCASE } from "@/content/eportfolio";
import { ALL_SLOTS, HERO_LINE, HOBBIES, SHELF_LINE, SHOWING_UP, filled } from "@/content/eportfolio-beyond";

const PUBLIC = path.resolve(__dirname, "..", "..", "public");
const html = (el: React.ReactElement) => renderToStaticMarkup(el);

const PAGES: [string, () => React.ReactElement, string[]][] = [
  ["/eportfolio", () => <ProfilePage />, ["accomplishments", "cv", "principles", "outside"]],
  ["/eportfolio/clarity", () => <ClarityPage />, ["project", "artifacts", "learned", "went-well", "again", "gaps", "next"]],
  ["/eportfolio/reflection", () => <ReflectionPage />, ["philosophy", "showcase"]],
  ["/eportfolio/goals", () => <GoalsPage />, ["goals", "informed", "skills", "elsewhere"]],
  ["/eportfolio/beyond", () => <BeyondPage />, ["fun", "made", "people", "shelf"]],
  ["/eportfolio/bibliography", () => <BibliographyPage />, ["references", "images"]],
];

function hrefs(markup: string): string[] {
  return [...markup.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));
}

describe("ePortfolio tabs", () => {
  it("has the guidebook's tabs plus Beyond the Classroom (before Bibliography), each with a page", () => {
    expect(TABS.map((t) => t.href)).toEqual(PAGES.map(([href]) => href));
    expect(TABS.map((t) => t.label)).toEqual(["Profile", "CEL Project", "Learning & Reflection", "Goals", "Beyond the Classroom", "Bibliography"]);
  });

  it("the layout carries the nav, a skip link, the way back to the desk and the appearance switch", () => {
    const markup = html(<Layout params={Promise.resolve({})}>{<p>child</p>}</Layout>);
    for (const t of TABS) expect(markup).toContain(`href="${t.href}"`);
    expect(markup).toContain('href="#ep-main"');
    expect(markup).toContain('href="/?desk"');
    expect(markup).toContain('role="radiogroup"');
    expect(markup).toContain('aria-label="ePortfolio sections"');
  });

  it("marks exactly the current tab with aria-current=page", () => {
    for (const [href] of PAGES) {
      pathname = href;
      const markup = html(<EpNav tabs={TABS} />);
      expect(markup.match(/aria-current="page"/g)?.length, href).toBe(1);
      const current = markup.match(/<a [^>]*aria-current="page"[^>]*>/)![0];
      expect(current).toContain(`href="${href}"`);
    }
    expect(isCurrent("/eportfolio", "/eportfolio/")).toBe(true);
    expect(isCurrent("/eportfolio", "/eportfolio/clarity")).toBe(false);
  });

  it.each(PAGES)("%s renders one h1 and its sections", (_href, page, ids) => {
    const markup = html(page());
    expect(markup.match(/<h1/g)?.length).toBe(1);
    for (const id of ids) expect(markup, id).toContain(`id="${id}"`);
  });
});

describe("ePortfolio content the guidebook requires", () => {
  it("the CEL page answers 'what would I do differently' and every artifact explains itself", () => {
    const markup = html(<ClarityPage />);
    expect(markup).toContain("What I would do differently");
    expect(ARTIFACTS.length).toBeGreaterThanOrEqual(4);
    const formats = new Set(ARTIFACTS.map((a) => a.format.split(" · ")[0]));
    expect(formats.size, "artifacts in more than one medium").toBeGreaterThanOrEqual(3);
    for (const a of ARTIFACTS) {
      expect(a.why.length, a.id).toBeGreaterThan(60);
      expect(a.shows.length, a.id).toBeGreaterThan(60);
      expect(markup).toContain(`id="${a.id}"`);
    }
  });

  it("the reflection page showcases two reflections, each saying why it was chosen", () => {
    expect(SHOWCASE).toHaveLength(2);
    const markup = html(<ReflectionPage />);
    expect(markup.match(/Why I chose it/g)?.length).toBe(2);
  });

  it("every artifact is cited in the bibliography", () => {
    const keys = new Set(REFERENCES.map((r) => r.key));
    for (const a of ARTIFACTS) expect(keys.has(a.cite), a.cite).toBe(true);
  });

  it("references are alphabetical and their markup is <em> and entities only", () => {
    const sortKey = (h: string) => h.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").toLowerCase();
    const sorted = [...REFERENCES].sort((a, b) => sortKey(a.html).localeCompare(sortKey(b.html)));
    expect(REFERENCES.map((r) => r.key)).toEqual(sorted.map((r) => r.key));
    for (const r of REFERENCES) {
      const tags = [...r.html.matchAll(/<\/?([a-z]+)[^>]*>/g)].map((m) => m[1]);
      expect(tags.every((t) => t === "em"), r.key).toBe(true);
    }
  });
});

describe("ePortfolio links and files", () => {
  const all = PAGES.flatMap(([, page]) => hrefs(html(page())));

  it("every same-site file link points at a file that exists in public/", () => {
    const files = all.filter((h) => /^\/[^?#]+\.[a-z0-9]+$/i.test(h));
    expect(files.length).toBeGreaterThanOrEqual(4);
    for (const f of new Set(files)) expect(existsSync(path.join(PUBLIC, f)), f).toBe(true);
    for (const a of ARTIFACTS)
      for (const l of a.links) {
        if (l.href.startsWith("/") && /\.[a-z]+$/.test(l.href)) expect(existsSync(path.join(PUBLIC, l.href)), l.href).toBe(true);
      }
    expect(existsSync(path.join(PUBLIC, PROFILE.cv.href))).toBe(true);
    expect(existsSync(path.join(PUBLIC, "eportfolio/clarity-logo.svg"))).toBe(true);
  });

  it("every same-site page link goes to a tab, an anchor on one, or the desk", () => {
    const tabs = new Set(TABS.map((t) => t.href));
    const slugs = new Set(loadProjects().map((p) => p.slug));
    const pages = all.filter((h) => h.startsWith("/") && !/\.[a-z0-9]+$/i.test(h.split(/[?#]/)[0]) && !h.startsWith("/_next/"));
    for (const p of pages) {
      const base = p.split("#")[0];
      const caseStudy = /^\/projects\/([a-z0-9-]+)$/.exec(base);
      expect(base === "/?desk" || tabs.has(base) || (caseStudy !== null && slugs.has(caseStudy[1])), p).toBe(true);
    }
  });

  it("external links are https and open in a new tab", () => {
    for (const [, page] of PAGES) {
      const markup = html(page());
      for (const m of markup.matchAll(/<a [^>]*href="(https?:[^"]+)"[^>]*>/g)) {
        expect(m[1].startsWith("https://"), m[1]).toBe(true);
        expect(m[0], m[1]).toContain('target="_blank"');
        expect(m[0], m[1]).toContain('rel="noreferrer"');
      }
    }
  });

  it("public/eportfolio holds only web images (≤ 300 KB), the PDFs (≤ 3 MB) and the logo", () => {
    const dir = path.join(PUBLIC, "eportfolio");
    const walk = (d: string): string[] =>
      readdirSync(d, { withFileTypes: true }).flatMap((e) =>
        e.name.startsWith(".") ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)],
      );
    for (const f of walk(dir)) {
      const ext = path.extname(f).toLowerCase();
      const size = statSync(f).size;
      expect([".webp", ".jpg", ".jpeg", ".pdf", ".svg"], f).toContain(ext);
      expect(size, f).toBeLessThanOrEqual(ext === ".pdf" ? 3 * 1024 * 1024 : 300 * 1024);
    }
  });
});

describe("Beyond the Classroom", () => {
  it("every photo slot with a src points at a file in public/, and has alt text", () => {
    for (const slot of ALL_SLOTS) {
      if (!slot.src) continue;
      expect(existsSync(path.join(PUBLIC, slot.src)), slot.src).toBe(true);
      expect(slot.alt.length, slot.src).toBeGreaterThan(10);
    }
    for (const slot of ALL_SLOTS) expect(slot.label.trim().length).toBeGreaterThan(1);
  });

  it("an empty slot renders a labelled tinted frame, never an <img> without a source", () => {
    const markup = html(<BeyondPage />);
    expect(markup).toContain("data-placeholder");
    expect(markup).not.toMatch(/<img[^>]*src=""/);
    // every empty frame says explicitly that its photo still has to be added
    const empties = [...markup.matchAll(/<div class="ep-photo ep-photo--empty[^"]*"[^>]*>(.*?)<\/div>/g)];
    expect(empties.length).toBeGreaterThan(5);
    for (const m of empties) expect(m[1]).toMatch(/^<span class="ep-photo-todo">Photo to be added<\/span><span class="ep-photo-label">[^<]+<\/span>$/);
    expect(markup).toContain('<span class="ep-photo-label">Me on the tennis court</span>');
  });

  it("a real photo's caption is its own slot's label, inside its own frame (no borrowed captions)", () => {
    let captioned = 0;
    for (const [, page] of PAGES) {
      const markup = html(page()).replace(/&#x27;/g, "'");
      for (const m of markup.matchAll(/<figure class="ep-photo[^"]*"[^>]*><img src="([^"]+)" alt="[^"]*"\/>(?:<figcaption class="ep-photo-cap">([^<]+)<\/figcaption>)?<\/figure>/g)) {
        if (!m[2]) continue;
        const slot = ALL_SLOTS.find((s) => s.src === m[1]);
        expect(slot, m[1]).toBeDefined();
        expect(m[2], m[1]).toBe(slot!.label);
        captioned++;
      }
    }
    expect(captioned, "captions found on real photos").toBeGreaterThanOrEqual(4);
    // the two photos already on the desk are captioned truthfully
    expect(ALL_SLOTS.find((s) => s.src === "/images/kalp/desk.webp")?.label).toBe("Me");
    expect(ALL_SLOTS.find((s) => s.src === "/images/kalp/about.webp")?.label).toBe("Me, outside");
  });

  it("labels are plain descriptions, not draft 'X, or Y' wording or a 'Photo:' prefix", () => {
    for (const slot of ALL_SLOTS) {
      expect(slot.label, slot.label).not.toMatch(/, or |^Photo:|^Screenshot:|\(no /);
    }
  });

  it("lines Kalp has not written yet (TODO) never render", () => {
    expect(filled("TODO(Kalp): later")).toBe(false);
    expect(filled("  ")).toBe(false);
    expect(filled("Real words.")).toBe(true);
    for (const [, page] of PAGES) expect(html(page()), "TODO leaked").not.toMatch(/TODO/);
    // and the filled ones do
    const markup = html(<BeyondPage />).replace(/&#x27;/g, "'");
    for (const h of HOBBIES) {
      expect(markup).toContain(h.line);
      if (filled(h.shows)) expect(markup).toContain(h.shows);
    }
    if (!filled(HERO_LINE)) expect(markup).not.toContain("ep-collage-line");
    if (!filled(SHELF_LINE)) expect(markup).not.toContain(SHELF_LINE);
  });

  it("the volunteering slots keep the no-patients/residents/students rule in the content file", () => {
    const src = readFileSync(path.resolve(__dirname, "..", "..", "content", "eportfolio-beyond.ts"), "utf8");
    expect(src).toMatch(/MUST NOT SHOW PATIENTS, RESIDENTS, FAMILIES OR STUDENTS/);
    expect(SHOWING_UP.map((s) => s.photo.label)).toEqual(["Hospice Vaughan", "Victoria Hospital", "Tutoring", "A TDSB chess tournament"]);
  });
});

describe("team files are not downloadable (Kalp, 2026-12-10)", () => {
  const TEAM = ["Clarity_Executive_Summary.pdf", "Clarity_Pitch_Deck.pdf"];

  it("the team PDFs are not in public/ at all", () => {
    const walk = (d: string): string[] =>
      readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [e.name]));
    const all = walk(PUBLIC);
    for (const f of TEAM) expect(all, f).not.toContain(f);
    expect(all.filter((f) => /executive.?summary|pitch.?deck/i.test(f) && f.endsWith(".pdf"))).toEqual([]);
  });

  it("no page, artifact or reference links to them", () => {
    for (const [, page] of PAGES) {
      const markup = html(page());
      for (const f of TEAM) expect(markup, f).not.toContain(f);
    }
    const json = JSON.stringify({ ARTIFACTS, REFERENCES });
    for (const f of TEAM) expect(json, f).not.toContain(f);
  });

  it("team artifacts are previews: a note, no links", () => {
    for (const id of ["exec-summary", "pitch-deck"]) {
      const a = ARTIFACTS.find((x) => x.id === id)!;
      expect(a.links, id).toEqual([]);
      expect(a.teamPreview, id).toMatch(/team document, shown here as a preview only/i);
    }
    const refs = REFERENCES.filter((r) => /Executive summary|Joint inflammation, measured/.test(r.html));
    expect(refs).toHaveLength(2);
    for (const r of refs) {
      expect(r.href, r.key).toBeUndefined();
      expect(r.html).toMatch(/\[Unpublished/);
    }
  });

  it("the pitch deck preview shows only finished slides", () => {
    const deck = ARTIFACTS.find((x) => x.id === "pitch-deck")!;
    const shown = [deck.image, ...(deck.more ?? [])].map((i) => (typeof i.src === "string" ? i.src : i.src.src));
    expect(shown.map((s) => path.basename(s))).toEqual(["deck-slide-01.webp", "deck-slide-02.webp"]);
    for (const n of ["05", "06", "11"]) expect(existsSync(path.join(PUBLIC, "eportfolio", `deck-slide-${n}.webp`)), n).toBe(false);
  });
});

describe("no puck (Kalp, 2026-12-10: the team moved away from it)", () => {
  it("no ePortfolio page and no Clarity content mentions a puck", () => {
    for (const [, page] of PAGES) expect(html(page()).toLowerCase()).not.toContain("puck");
    const root = path.resolve(__dirname, "..", "..");
    for (const f of ["content/eportfolio.ts", "content/eportfolio-beyond.ts", "content/projects/clarity.ts", "projects.json", "components/showcase/diagrams/index.tsx"]) {
      expect(readFileSync(path.join(root, f), "utf8").toLowerCase(), f).not.toContain("puck");
    }
  });
});

