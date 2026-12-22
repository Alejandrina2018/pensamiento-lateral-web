import type { Metadata } from "next";
import ServiceHero from "@/components/service/ServiceHero";
import CapabilityList from "@/components/service/CapabilityList";
import StructuredIndex from "@/components/service/StructuredIndex";
import CasePreview from "@/components/case/CasePreview";
import RelatedArticles from "@/components/insight/RelatedArticles";
import CTASection from "@/components/ui/CTASection";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import DataPattern from "@/components/visualizations/DataPattern";
import { getRelatedInsights } from "@/sanity/lib/relatedInsights";
import {
  DATOS_HERO,
  DATOS_CAPABILITIES_INTRO,
  DATOS_CAPABILITIES,
  DATOS_OUTPUTS,
  DATOS_CASE,
  DATOS_RELATED_SLUGS,
  DATOS_FINAL_CTA,
} from "@/lib/data/datos";
import { buildMetadata } from "@/lib/seo";

// Dedicated SEO copy (Etapa 2.2) — distinct from the visible hero copy
// above, never shown in the UI. Approved separately from final-copy.md.
export const metadata: Metadata = buildMetadata({
  title: "Análisis de Datos y Business Intelligence — Pensamiento Lateral",
  description:
    "Integramos y analizamos datos dispersos para construir KPIs, dashboards y herramientas de Business Intelligence que facilitan la gestión.",
  path: "/datos",
});

export default async function DatosPage() {
  const relatedInsights = await getRelatedInsights(DATOS_RELATED_SLUGS);

  return (
    <>
      <ServiceHero
        eyebrow={DATOS_HERO.eyebrow}
        title={DATOS_HERO.title}
        body={DATOS_HERO.body}
        ctaLabel={DATOS_HERO.ctaLabel}
        ctaHref={DATOS_HERO.ctaHref}
        visual={<DataPattern variant="grid-only" className="h-full w-full" />}
      />

      {/* "Dar valor a los datos" (ContextIntro, DATOS_CONTEXT — still in
          src/lib/data/datos.ts, kept for rollback) was removed from render
          here: design-review pass to get to the team's bios / concrete
          service content faster. That section was bg-sand/40, sitting
          between the cream Hero and this cream section — removing it put
          two cream sections back to back. Recomposed the backgrounds below
          so cream/sand keeps strictly alternating all the way to the end
          of the page (a second design-review pass caught the closing CTA
          defaulting to bg-cream and fusing with Artículos relacionados,
          also bg-cream, right above it): Hero(cream) → this
          section(sand) → De los datos a herramientas de gestión(cream) →
          Caso destacado(sand) → Artículos relacionados(cream, default) →
          CTA(sand, via CTASection's `background` prop). */}
      <section className="bg-sand/40">
        <Container className="py-20 md:py-28">
          <Eyebrow as="h2">{DATOS_CAPABILITIES_INTRO.title}</Eyebrow>
          <p className="mt-4 max-w-(--measure) text-lg text-slate/80">{DATOS_CAPABILITIES_INTRO.body}</p>
          <div className="mt-12">
            <CapabilityList items={DATOS_CAPABILITIES} columns={2} />
          </div>
        </Container>
      </section>

      <section className="bg-cream">
        <Container className="py-20 md:py-28">
          <h2 className="text-display-md font-semibold text-slate">{DATOS_OUTPUTS.title}</h2>
          <p className="mt-4 max-w-(--measure) text-lg text-slate/80">{DATOS_OUTPUTS.body}</p>
          <p className="mt-8 text-sm font-medium uppercase tracking-widest text-slate/70">{DATOS_OUTPUTS.label}</p>
          <div className="mt-4 max-w-5xl">
            <StructuredIndex terms={DATOS_OUTPUTS.terms} />
          </div>
        </Container>
      </section>

      {/* Bottom padding trimmed (pb-28→pb-14 desktop) to close the gap to
          Artículos relacionados below, matched by that section's own
          `compact` top padding — measured together as one 208px→112px
          desktop gap (see commit message). Top padding (gap to "De los
          datos a herramientas de gestión" above) is untouched — not
          part of this request. */}
      <section className="bg-sand/40">
        <Container className="pt-20 pb-10 md:pt-28 md:pb-14">
          <Eyebrow as="h2">Caso destacado</Eyebrow>
          <div className="mt-8">
            <CasePreview caseItem={DATOS_CASE} />
          </div>
        </Container>
      </section>

      <RelatedArticles insights={relatedInsights} wideSingle compact compactBottom />

      <CTASection
        title={DATOS_FINAL_CTA.title}
        body={DATOS_FINAL_CTA.body}
        primaryAction={<Button href={DATOS_FINAL_CTA.ctaHref}>{DATOS_FINAL_CTA.ctaLabel}</Button>}
        wide
        compactTop
        background="sand"
      />
    </>
  );
}
