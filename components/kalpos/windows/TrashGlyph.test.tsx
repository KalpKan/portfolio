import { describe, expect, it } from "vitest";
import { render } from "@/test/render";
import ScrappedGlyph from "@/components/kalpos/ScrappedGlyph";
import TrashWindow from "@/components/kalpos/windows/TrashWindow";
import { SCRAPPED } from "@/lib/scrapped";

describe("Trash picture slots", () => {
  it("draws a glyph for every entry, aria-hidden, none blank", () => {
    const { container, unmount } = render(<TrashWindow />);
    const slots = container.querySelectorAll("li .kos-scrap-glyph");
    expect(slots.length).toBe(SCRAPPED.length);
    slots.forEach((el, i) => {
      expect(el.getAttribute("aria-hidden")).toBe("true");
      expect(el.getAttribute("data-glyph")).toBe(SCRAPPED[i].glyph);
      expect(el.querySelectorAll("svg path, svg rect, svg circle").length).toBeGreaterThan(2);
    });
    expect(container.textContent).toContain("Ideas I scrapped.");
    expect(container.textContent).not.toContain("Two ideas");
    unmount();
  });
  it("every SCRAPPED entry names a glyph", () => {
    for (const s of SCRAPPED) expect(s.glyph).toBeTruthy();
  });
  it("falls back to a neutral drawing without a glyph", () => {
    const { container, unmount } = render(<ScrappedGlyph />);
    const el = container.querySelector(".kos-scrap-glyph")!;
    expect(el.getAttribute("data-glyph")).toBe("fallback");
    expect(el.getAttribute("aria-hidden")).toBe("true");
    expect(el.querySelectorAll("svg rect").length).toBe(1);
    unmount();
  });
});
