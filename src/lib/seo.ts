import type { Metadata } from "next";

/**
 * Absolute site URL (CLAUDE.md #27/#28) — https://pensamientolateral.com.ar
 * in production; falls back to localhost only when the env var is unset
 * (local dev without .env.local).
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * Canonical + Open Graph + Twitter metadata for a static page, built from
 * its existing title/description — never invents new copy, just wraps
 * what the page already renders. Pages with their own Sanity-driven SEO
 * fields (e.g. /casos/[slug], /insights/[slug]) build their own Metadata
 * instead of using this helper.
 */
export function buildMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description?: string;
  path: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "Pensamiento Lateral",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
