import type { NextConfig } from "next";
import { posthogRewrites } from "./lib/posthog-rewrites";
import { loadProjects, redirectFor } from "./lib/projects";

/**
 * /projects/<slug> -> the registry's `redirect` page, as a temporary (307)
 * redirect: Clarity -> /eportfolio/clarity while Med Sci 4000E is marked.
 * Delete the `redirect` line from projects.json and this list is empty again.
 */
export function showcaseRedirects() {
  return loadProjects().flatMap((p) => {
    const to = redirectFor(p);
    return to ? [{ source: `/projects/${p.slug}`, destination: to, permanent: false }] : [];
  });
}

const nextConfig: NextConfig = {
  // PostHog reverse proxy: the browser talks to /ingest on this origin and
  // Next.js forwards to PostHog's US cloud (docs/analytics.md).
  async rewrites() {
    return posthogRewrites();
  },
  async redirects() {
    return showcaseRedirects();
  },
  // PostHog's API endpoints keep their trailing slash (/ingest/e/), so Next
  // must not 308-redirect them to a slash-less path.
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
