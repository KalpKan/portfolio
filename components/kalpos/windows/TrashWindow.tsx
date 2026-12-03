import ScrappedGlyph from "@/components/kalpos/ScrappedGlyph";
import { SCRAPPED } from "@/lib/scrapped";

/** Not mocked; "opening it shows scrapped ideas" (2e): no repos. */
export default function TrashWindow() {
  return (
    <div className="kos-body">
      <h2>Scrapped ideas</h2>
      <p className="kos-muted">Ideas I scrapped.</p>
      <ul className="kos-rows">
        {SCRAPPED.map((s) => (
          <li key={s.name} className="kos-row">
            <ScrappedGlyph id={s.glyph} />
            <span style={{ minWidth: 0 }}>
              <b>
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.name}
                  </a>
                ) : (
                  s.name
                )}
              </b>
              <span className="kos-muted">{s.line}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
