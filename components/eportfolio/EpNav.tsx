"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Tab } from "@/content/eportfolio";

/** The five top-level tabs. The current page carries aria-current="page". */
export function isCurrent(href: string, pathname: string | null): boolean {
  const path = (pathname ?? "").replace(/\/$/, "") || "/";
  return path === href;
}

export default function EpNav({ tabs }: { tabs: readonly Tab[] }) {
  const pathname = usePathname();
  return (
    <nav className="ep-tabs" aria-label="ePortfolio sections">
      <ul>
        {tabs.map((t) => {
          const current = isCurrent(t.href, pathname);
          return (
            <li key={t.href}>
              <Link href={t.href} aria-current={current ? "page" : undefined} className="ep-tab">
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
