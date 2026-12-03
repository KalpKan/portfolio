import { describe, it, expect, vi, beforeAll } from "vitest";

vi.mock("@/lib/track", () => ({ track: vi.fn() }));

import { render } from "@/test/render";
import { loadProjects, redirectFor, RegistrySchema } from "./projects";
import { tilesFor } from "./tiles";
import { INITIAL_STATE, runLine, type ShellContext } from "./shell";
import { fixtureVfs } from "./vfs.fixture";
import { initialSignals } from "./signal";
import Tile from "@/components/kalpos/Tile";
import ProjectsWindow from "@/components/kalpos/windows/ProjectsWindow";
import { showcaseRedirects } from "@/next.config";
import ProjectPage from "@/app/projects/[slug]/page";

// While Med Sci 4000E is marked, the desk's Clarity tile goes to the
// ePortfolio's Clarity page instead of the case-study window (Kalp,
// 2026-12-03). One registry line does it: projects.json "redirect". To switch
// back, delete that line; these tests then need their Clarity expectations
// flipped (the case-study tests in app/projects/[slug] cover the window).

beforeAll(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
});

const tiles = tilesFor(loadProjects());
const clarity = tiles.find((t) => t.slug === "clarity")!;

describe("Clarity routes to the ePortfolio (registry redirect)", () => {
  it("only Clarity carries a redirect, and it is /eportfolio/clarity", () => {
    const withRedirect = loadProjects().filter((p) => redirectFor(p));
    expect(withRedirect.map((p) => p.slug)).toEqual(["clarity"]);
    expect(clarity.kind).toBe("case");
    expect(clarity.redirect).toBe("/eportfolio/clarity");
    expect(clarity.href).toBe("/eportfolio/clarity");
    for (const t of tiles.filter((t) => t.kind === "case" && t.slug !== "clarity")) {
      expect(t.redirect, t.slug).toBeUndefined();
      expect(t.href).toBe(`/projects/${t.slug}`);
    }
  });

  it("the registry refuses a redirect that leaves the site", () => {
    const bad = { projects: [{ slug: "x", name: "X", tagline: "t", type: "showcase", status: "live", repo: null, tags: [], redirect: "https://evil.example" }] };
    expect(RegistrySchema.safeParse(bad).success).toBe(false);
  });

  it("the desk tile is a same-tab link to the ePortfolio page, not a window button", () => {
    const r = render(<Tile tile={clarity} signal="none" onOpenCase={vi.fn()} />);
    const a = r.container.querySelector("a.kos-tile")!;
    expect(a.getAttribute("href")).toBe("/eportfolio/clarity");
    expect(a.hasAttribute("target")).toBe(false);
    expect(r.container.querySelector("button.kos-tile")).toBeNull();
    expect(r.container.textContent).toContain("ePortfolio");
    r.unmount();
  });

  it("in the Projects window the Clarity tile links there and other case studies still open windows", () => {
    const onOpenCase = vi.fn();
    const r = render(<ProjectsWindow tiles={tiles} signals={initialSignals(tiles)} onOpenCase={onOpenCase} checkedAt={null} />);
    const cell = r.container.querySelector('li[data-slug="clarity"] a.kos-tile');
    expect(cell?.getAttribute("href")).toBe("/eportfolio/clarity");
    expect(r.container.querySelector('li[data-slug="unpark"] button.kos-tile')).not.toBeNull();
    r.unmount();
  });

  it("the terminal's `open clarity` goes to the ePortfolio page in the same tab", () => {
    const ctx: ShellContext = { root: fixtureVfs(), tiles, signals: {}, now: () => new Date(2026, 11, 3) };
    const res = runLine(ctx, INITIAL_STATE, "open clarity");
    expect(res.effects).toContainEqual({ type: "open", slug: "clarity", href: "/eportfolio/clarity", external: false });
    const up = runLine(ctx, INITIAL_STATE, "open unpark");
    expect(up.effects).toContainEqual({ type: "open", slug: "unpark", href: "/projects/unpark", external: false });
  });

  it("/projects/clarity is a temporary redirect in next.config.ts, with a page-level backstop", async () => {
    expect(showcaseRedirects()).toEqual([{ source: "/projects/clarity", destination: "/eportfolio/clarity", permanent: false }]);
    await expect(ProjectPage({ params: Promise.resolve({ slug: "clarity" }) } as never)).rejects.toThrow(/NEXT_REDIRECT/);
  });
});
