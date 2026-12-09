import { beforeAll, describe, expect, it } from "vitest";
import { render } from "@/test/render";
import { HOBBIES } from "@/lib/site";
import { HobbyArt } from "./HobbyGlyph";
import { hobbyText } from "@/lib/vfs";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import HobbiesWindow from "./windows/HobbiesWindow";

beforeAll(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
});

/** Emoji and other pictographs: the desk draws its own marks, never types one. */
const PICTOGRAPH = /\p{Extended_Pictographic}/u;

describe("HobbyArt (the picture until a photo exists)", () => {
  it("draws the hobby large on its own colour, with no text and no emoji, hidden from assistive tech", () => {
    for (const h of HOBBIES) {
      const { container, unmount } = render(<HobbyArt id={h.slug} />);
      const art = container.querySelector(`.kos-hobby-art.kos-hobby-art--${h.slug}`)!;
      expect(art, h.slug).not.toBeNull();
      expect(art.getAttribute("aria-hidden")).toBe("true");
      const mark = art.querySelector("svg.kos-hobby-art-mark")!;
      expect(mark.getAttribute("viewBox")).toBe("0 0 26 26");
      // A drawing, not an empty box: at least two painted shapes.
      expect(mark.querySelectorAll("path, circle, ellipse").length, h.slug).toBeGreaterThanOrEqual(2);
      expect(container.textContent).toBe("");
      unmount();
    }
  });

  it("gives each hobby its own drawing and its own ground", () => {
    const drawings = HOBBIES.map((h) => {
      const { container, unmount } = render(<HobbyArt id={h.slug} />);
      const html = container.innerHTML;
      unmount();
      return html;
    });
    expect(new Set(drawings).size).toBe(HOBBIES.length);
  });
});

describe("the Hobbies window (a pinboard of prints)", () => {
  it("pins one print per hobby: picture, name, Kalp's line, stickers and link", () => {
    const { container, unmount } = render(<HobbiesWindow hobbies={HOBBIES} />);
    const prints = [...container.querySelectorAll("ul.kos-hobbies > li.kos-print")] as HTMLElement[];
    expect(prints).toHaveLength(HOBBIES.length);
    prints.forEach((print, i) => {
      const h = HOBBIES[i];
      expect(print.querySelector("b")!.textContent).toBe(h.name);
      expect(print.querySelector("small")!.textContent).toBe(h.line);
      expect(print.style.getPropertyValue("--tilt")).toMatch(/^-?\d+(\.\d+)?deg$/);
      if (h.photo) {
        const img = print.querySelector("img")!;
        expect(img.getAttribute("src")).toBe(h.photo.src);
        expect(img.getAttribute("alt")!.length).toBeGreaterThan(20);
        expect(print.querySelector(".kos-hobby-art")).toBeNull();
      } else {
        expect(print.querySelector("img")).toBeNull();
        expect(print.querySelector(".kos-hobby-art svg")).not.toBeNull();
      }
      expect([...print.querySelectorAll(".kos-sticker")].map((n) => n.textContent)).toEqual([...(h.stats ?? [])]);
      const link = print.querySelector("a");
      if (h.link) {
        expect(link!.getAttribute("href")).toBe(h.link.href);
        expect(link!.getAttribute("target")).toBe("_blank");
        expect(link!.getAttribute("aria-label")).toContain("opens in a new tab");
      } else {
        expect(link).toBeNull();
      }
    });
    expect(PICTOGRAPH.test(container.textContent ?? "")).toBe(false);
    unmount();
  });

  it("shows Kalp's optional extra line only when it is filled", () => {
    const base = { slug: "tennis" as const, name: "Tennis", line: "I love playing tennis." };
    const empty = render(<HobbiesWindow hobbies={[{ ...base, more: "" }]} />);
    expect(empty.container.querySelector(".kos-print-more")).toBeNull();
    empty.unmount();
    const filled = render(<HobbiesWindow hobbies={[{ ...base, more: "Mostly doubles." }]} />);
    expect(filled.container.querySelector(".kos-print-more")?.textContent).toBe("Mostly doubles.");
    filled.unmount();
  });

  it("keeps the empty state when nothing is filed", () => {
    const { container, unmount } = render(<HobbiesWindow />);
    expect(container.textContent).toContain("Nothing filed yet");
    expect(container.querySelector("ul.kos-hobbies")).toBeNull();
    unmount();
  });
});

describe("SITE.hobbies", () => {
  it("is the five Kalp named, in his voice, with only the facts he gave", () => {
    expect(HOBBIES.map((h) => h.name).sort()).toEqual(["Clash Royale", "Reselling", "Sim racing", "Swimming", "Tennis"]);
    for (const h of HOBBIES) {
      expect(h.slug).toMatch(/^[a-z][a-z-]*$/);
      expect(h.line.length).toBeGreaterThan(8);
      expect(h.line.length).toBeLessThanOrEqual(140);
      expect(h.line.endsWith(".")).toBe(true);
      // No generated-copy tells: no em dashes, no "passion", no stacked hype.
      expect(h.line).not.toMatch(/—|passion|journey|thrill|unleash|elevat/i);
      expect("more" in h, `${h.slug} has the optional more field for Kalp`).toBe(true);
    }
    const by = Object.fromEntries(HOBBIES.map((h) => [h.slug, h]));
    expect(by.swimming.line).toContain("City of Toronto");
    expect(by["clash-royale"].stats).toContain("14K trophies");
    expect(by["clash-royale"].link?.href).toBe("https://emotes.kalpkan.com");
    expect(by.reselling.line).toContain("KK Sneaks");
    expect(by.reselling.stats).toContain("$10K+ in sales");
  });

  it("points every photo at a committed WebP under public/images/hobbies, under 200 KB", () => {
    for (const h of HOBBIES.filter((x) => x.photo)) {
      expect(h.photo!.src).toBe(`/images/hobbies/${h.slug}.webp`);
      const file = path.join(process.cwd(), "public", h.photo!.src);
      expect(existsSync(file), file).toBe(true);
      expect(statSync(file).size).toBeLessThanOrEqual(200 * 1024);
    }
  });

  it("writes the same facts into the terminal's /hobbies/<slug>.md", () => {
    const clash = HOBBIES.find((h) => h.slug === "clash-royale")!;
    expect(hobbyText(clash)).toBe(`# Clash Royale\n\n${clash.line}\n\n14K trophies · https://emotes.kalpkan.com`);
    expect(hobbyText({ slug: "tennis", name: "Tennis", line: "I love playing tennis.", more: "Mostly doubles." })).toBe(
      "# Tennis\n\nI love playing tennis.\n\nMostly doubles.",
    );
  });
});
