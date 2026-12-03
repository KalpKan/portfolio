import { SCRAPPED } from "@/lib/scrapped";

/** Not mocked; "opening it shows scrapped ideas" (2e): two ideas, no repos. */
export default function TrashWindow() {
  return (
    <div className="kos-body">
      <h2>Scrapped ideas</h2>
      <p className="kos-muted">Two ideas I scrapped. Kept for the record, not on the desk.</p>
      <ul className="kos-rows">
        {SCRAPPED.map((s) => (
          <li key={s.name} className="kos-row">
            <i className="kos-row--icon" aria-hidden />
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
