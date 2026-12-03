import type { Metadata } from "next";
import "./eportfolio.css";
import EpNav from "@/components/eportfolio/EpNav";
import AppearanceSwitch from "@/components/eportfolio/AppearanceSwitch";
import { COURSE, TABS } from "@/content/eportfolio";
import { SITE } from "@/lib/site";
import { contactLinks } from "@/lib/contact";

// Kalp's Med Sci 4000E ePortfolio: an ordinary tabbed site under the desk's
// domain, not a desk window (2026-12-03). Same tokens as KalpOS (globals.css,
// DESIGN.md "ePortfolio"), its own type and layout. The appearance follows
// the desk's choice and can be changed here.

export const metadata: Metadata = {
  title: {
    template: "%s · Kalp Kansara ePortfolio",
    default: "Kalp Kansara ePortfolio",
  },
  description: "Kalp Kansara's Med Sci 4000E ePortfolio: profile, the Clarity community-engaged learning project, learning and reflection, goals, and bibliography.",
};

export default function EportfolioLayout({ children }: LayoutProps<"/eportfolio">) {
  const links = contactLinks(SITE.contact);
  return (
    <div className="ep">
      <a href="#ep-main" className="ep-skip">
        Skip to content
      </a>
      <header className="ep-top">
        <div className="ep-top-row">
          <a href="/eportfolio" className="ep-brand">
            <span className="ep-brand-name">Kalp Kansara</span>
            <span className="ep-brand-sub">Med Sci 4000E ePortfolio</span>
          </a>
          <div className="ep-top-tools">
            <AppearanceSwitch />
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full load, so the desk's pre-paint boot script sees ?desk */}
            <a href="/?desk" className="ep-home">
              kalpkan.com <span aria-hidden="true">↩</span>
            </a>
          </div>
        </div>
        <EpNav tabs={TABS} />
      </header>
      <main id="ep-main" className="ep-main" tabIndex={-1}>
        {children}
      </main>
      <footer className="ep-foot">
        <div className="ep-foot-inner">
          <p>
            Kalp Kansara · {COURSE}
          </p>
          <p>
            {links.map((l, i) => (
              <span key={l.href}>
                {i ? " · " : ""}
                <a href={l.href} {...(l.kind === "email" ? {} : { target: "_blank", rel: "noreferrer" })}>
                  {l.label}
                </a>
              </span>
            ))}
            {" · "}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full load, so the desk's pre-paint boot script sees ?desk */}
            <a href="/?desk">Back to the desk</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
