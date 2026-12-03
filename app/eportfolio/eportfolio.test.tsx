import { describe, it, expect, vi } from "vitest";
import { existsSync, readdirSync, statSync } from "node:fs";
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
    for (const slot of ALL_SLOTS) expect(slot.label.length).toBeGreaterThan(3);
  });

  it("an empty slot renders a labelled tinted frame, never an <img> without a source", () => {
    const markup = html(<BeyondPage />);
    expect(markup).toContain("data-placeholder");
    expect(markup).toContain("Photo: me on the tennis court");
    expect(markup).not.toMatch(/<img[^>]*src=""/);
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

  it("volunteering photo slots say no patients, residents or students", () => {
    for (const s of SHOWING_UP) expect(s.photo.label, s.entry.slug).toMatch(/\(no /);
  });
});

