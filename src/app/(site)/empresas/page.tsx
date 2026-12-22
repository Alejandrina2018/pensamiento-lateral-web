import type { Metadata } from "next";
import ServiceHero from "@/components/service/ServiceHero";
import ConnectionIntro from "@/components/service/ConnectionIntro";
import CapabilityList from "@/components/service/CapabilityList";
import CompactCaseList from "@/components/case/CompactCaseList";
import RelatedArticles from "@/components/insight/RelatedArticles";
import CTASection from "@/components/ui/CTASection";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import TagList from "@/components/ui/TagList";
import WordConnections from "@/components/visualizations/WordConnections";
import { getRelatedInsights } from "@/sanity/lib/relatedInsights";
import { getCasesBySlugs } from "@/sanity/lib/relatedCases";
import type { CompactCaseItem } from "@/types/audience";
import {
  EMPRESAS_HERO,
  EMPRESAS_HERO_WORDS,
  EMPRESAS_CONNECTION,
  EMPRESAS_CHALLENGES,
  EMPRESAS_CAPABILITY_SUMMARY_TITLE,
  EMPRESAS_CAPABILITY_SUMMARY,
  EMPRESAS_CASES_TITLE,
  EMPRESAS_CASE_SLUGS,
  EMPRESAS_SECTORS,
  EMPRESAS_RELATED_SLUGS,
  EMPRESAS_FINAL_CTA,
} from "@/lib/data/empresas";
import { buildMetadata } from "@/lib/seo";

// Dedicated SEO copy (Etapa 2.2) — distinct from the visible hero copy
// above, never shown in the UI. Approved separately from final-copy.md.
export const metadata: Metadata = buildMetadata({
  title: "Investigación y Datos para Empresas — Pensamiento Lateral",
  description:
    "Ayudamos a empresas a comprender a sus clientes y mercados, integrar sus datos y mejorar procesos para tomar decisiones con mayor evidencia.",
  path: "/empresas",
});

export default async function EmpresasPage() {
  const relatedInsights = await getRelatedInsights(EMPRESAS_RELATED_SLUGS);
  // "Ver caso" and the /casos/<slug> href are fixed listing-row UI, not
  // per-document Sanity content — same reasoning as /casos' own listing
  // cutover (CASE_STUDY_LIST_PROJECTION's comment).
  const empresasCases: CompactCaseItem[] = (await getCasesBySlugs(EMPRESAS_CASE_SLUGS)).map((c) => ({
    name: c.client,
    tagline: c.listingHeadline,
    href: `/casos/${c.slug}`,
  }));

  return (
    <>
      <ServiceHero
        eyebrow={EMPRESAS_HERO.eyebrow}
        title={EMPRESAS_HERO.title}
        body={EMPRESAS_HERO.body}
        ctaLabel={EMPRESAS_HERO.ctaLabel}
        ctaHref={EMPRESAS_HERO.ctaHref}
        visual={<WordConnections words={EMPRESAS_HERO_WORDS} layout="converge" accent="terracotta" className="h-full w-full" />}
      />

      <section className="bg-sand/40">
        <Container className="py-20 md:py-28">
          <ConnectionIntro {...EMPRESAS_CONNECTION} />
          <div className="mt-16">
            <CapabilityList items={EMPRESAS_CHALLENGES} columns={2} />
          </div>
        </Container>
      </section>

      <section className="bg-cream">
        <Container className="py-20 md:py-28">
          <Eyebrow as="h2">{EMPRESAS_CAPABILITY_SUMMARY_TITLE}</Eyebrow>
          <div className="mt-8">
            <CapabilityList items={EMPRESAS_CAPABILITY_SUMMARY} columns={3} />
          </div>
        </Container>
      </section>

      <section className="bg-cream">
        <Container className="py-20 md:py-28">
          <h2 className="text-display-md font-semibold text-slate">{EMPRESAS_CASES_TITLE}</h2>
          <div className="mt-8">
            <CompactCaseList items={empresasCases} />
          </div>
        </Container>
      </section>

      {/* Bottom padding trimmed (pb-28→pb-14 desktop) to close the gap to
          Artículos relacionados below, paired with its `compact` prop —
          same reasoning and same values already used for /datos and
          /automatizaciones-ia. Top padding (gap to "Casos" above) is
          untouched — not part of this request. */}
      <section className="bg-sand/40">
        <Container className="pt-20 pb-10 md:pt-28 md:pb-14">
          <h2 className="text-display-md font-semibold text-slate">{EMPRESAS_SECTORS.title}</h2>
          <p className="mt-4 max-w-(--measure) text-lg text-slate/80">{EMPRESAS_SECTORS.body}</p>
          <div className="mt-6">
            <TagList tags={EMPRESAS_SECTORS.terms} />
          </div>
        </Container>
      </section>

      <RelatedArticles insights={relatedInsights} compact compactBottom />

      <CTASection
        title={EMPRESAS_FINAL_CTA.title}
        body={EMPRESAS_FINAL_CTA.body}
        primaryAction={<Button href={EMPRESAS_FINAL_CTA.ctaHref}>{EMPRESAS_FINAL_CTA.ctaLabel}</Button>}
        wide
        compactTop
      />
    </>
  );
}
