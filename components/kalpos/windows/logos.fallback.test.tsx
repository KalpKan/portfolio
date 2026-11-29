import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/outside", async (orig) => {
  const m = await orig<typeof import("@/lib/outside")>();
  const entry = { slug: "x", title: "X Org", role: "r", where: "w", dates: "d", text: "t", glyph: "chess" as const };
  return { ...m, OUTSIDE_SECTIONS: [{ heading: "Leadership", entries: [entry] }] };
});

import OutsideWindow from "./OutsideWindow";

describe("an entry without a logo", () => {
  it("still renders its drawn glyph and no img", () => {
    const html = renderToStaticMarkup(<OutsideWindow />);
    expect(html).not.toContain("<img");
    expect(html).toContain("kos-research-glyph");
    expect(html).toContain("<svg");
  });
});
