import type { ReactNode } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getGaMeasurementId } from "@/lib/env";
import { SITE_URL } from "@/lib/seo";

/**
 * Site chrome (Header/Footer) for every public marketing page. Split out
 * from the root layout so /studio (a sibling route, outside this group)
 * renders full-bleed without them — a technical requirement of embedding
 * the Sanity Studio, with no visual effect on any existing page: the
 * route group changes nothing about the URLs or the rendered output
 * here, only where the wrapping happens.
 *
 * GA4 is mounted here (not the root layout) for the same reason: it
 * covers every public page exactly once without instrumenting /studio.
 * `<GoogleAnalytics>` injects gtag.js once per render tree and relies on
 * GA4's own History API listening for SPA page_view tracking across
 * Next.js client-side navigations — no manual pathname-change tracking
 * is added on top, to avoid double page_view events.
 *
 * Organization JSON-LD (CLAUDE.md #28) lives here for the same reason —
 * once per public page, never on /studio. Approved content only (Etapa
 * 2.1): no logo/sameAs/address/telephone/foundingDate/numberOfEmployees,
 * none of it confirmed, so none of it is fabricated.
 */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Pensamiento Lateral",
  url: SITE_URL,
  description:
    "Consultora argentina de investigación social y de mercado, datos y Business Intelligence, automatizaciones e inteligencia artificial.",
};

export default function SiteLayout({ children }: { children: ReactNode }) {
  const gaId = getGaMeasurementId();

  return (
    <>
      {/* < escaping prevents a literal "</script>" from breaking the tag
          early — JSON.stringify alone doesn't escape "<". No dynamic
          content here, but kept consistent with every other JSON-LD block. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </>
  );
}
