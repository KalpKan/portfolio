// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import OutsideWindow from "./OutsideWindow";
import ResearchWindow from "./ResearchWindow";

describe("windows render logos", () => {
  it("shows an img with alt for each entry", () => {
    const a = renderToStaticMarkup(<OutsideWindow />);
    const b = renderToStaticMarkup(<ResearchWindow />);
    expect((a.match(/<img /g) ?? []).length).toBe(7);
    expect((b.match(/<img /g) ?? []).length).toBe(4);
    expect(a).toContain('alt="Hospice Vaughan logo"');
    expect(b).toContain('alt="Western University logo"');
  });
});
