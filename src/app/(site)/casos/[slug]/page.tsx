import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { toPlainText } from "@portabletext/react";
import CaseStudyLayout from "@/components/case/CaseStudyLayout";
import DataPattern from "@/components/visualizations/DataPattern";
import { sanityFetch } from "@/sanity/lib/fetch";
import { CASE_STUDY_BY_SLUG_QUERY, CASE_STUDY_SLUGS_QUERY } from "@/sanity/lib/queries";
import { CACHE_TAGS } from "@/sanity/lib/tags";
import { urlFor } from "@/sanity/lib/image";
import { SITE_URL } from "@/lib/seo";
import type { CaseStudyDetail, SanityImage } from "@/sanity/lib/types";

function canonicalFor(caseStudy: CaseStudyDetail): string {
  return caseStudy.canonicalOverride || `${SITE_URL}/casos/${caseStudy.slug}`;
}

function ogImageFor(caseStudy: CaseStudyDetail): SanityImage | undefined {
  return caseStudy.ogImage ?? caseStudy.featuredImage;
}

export async function generateStaticParams() {
  const slugs = await sanityFetch<{ slug: string }[]>({
    query: CASE_STUDY_SLUGS_QUERY,
    tags: [CACHE_TAGS.cases],
  });
  return slugs.map(({ slug }) => ({ slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

async function getCaseStudy(slug: string): Promise<CaseStudyDetail | null> {
  return sanityFetch<CaseStudyDetail | null>({
    query: CASE_STUDY_BY_SLUG_QUERY,
    params: { slug },
    tags: [CACHE_TAGS.cases],
  });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = await getCaseStudy(slug);
  if (!caseStudy) return {};

  const title = caseStudy.seoTitle || `${caseStudy.client} — Pensamiento Lateral`;
  // First paragraph only, matching the previous static behavior —
  // toPlainText() (the sanctioned Portable Text → string utility, never a
  // hand-rolled conversion) takes an array, so this wraps just the first
  // block rather than the whole `challenge`.
  const description =
    caseStudy.seoDescription || (caseStudy.challenge[0] ? toPlainText([caseStudy.challenge[0]]) : undefined);
  const canonical = canonicalFor(caseStudy);
  const imageSource = ogImageFor(caseStudy);
  const ogImageUrl = imageSource?.asset ? urlFor(imageSource).width(1200).height(630).fit("crop").url() : undefined;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      ...(ogImageUrl ? { images: [{ url: ogImageUrl, width: 1200, height: 630 }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = await getCaseStudy(slug);
  // Not found and unpublished behave identically: CASE_STUDY_BY_SLUG_QUERY
  // runs on the published-perspective client, so a draft-only document
  // simply never matches — no separate "is it published" check needed,
  // and no fallback to the old TS data either way.
  if (!caseStudy) notFound();

  const layoutData = {
    client: caseStudy.client,
    title: caseStudy.detailHeadline,
    challenge: caseStudy.challenge,
    approach: caseStudy.approach,
    whatWeDid: caseStudy.whatWeDid,
    evidence: caseStudy.evidence,
    finalQuestion: caseStudy.finalQuestion,
    finalBody: caseStudy.finalBody,
    ctaLabel: caseStudy.ctaLabel,
    ctaHref: caseStudy.ctaHref,
  };

  // BreadcrumbList JSON-LD (CLAUDE.md #28) — invisible structured data
  // only, no visible Breadcrumbs UI added in this etapa.
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Casos", item: `${SITE_URL}/casos` },
      { "@type": "ListItem", position: 3, name: caseStudy.client, item: canonicalFor(caseStudy) },
    ],
  };
  const breadcrumbScript = (
    // < escaping prevents a literal "</script>" inside any editor-entered
    // string (client name) from closing the tag early.
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
    />
  );

  // Per-case quiet background texture, approved individually — never a
  // dominant hero graphic (CLAUDE.md #6). Suono, Banco Provincia and GCBA
  // carry no visual at all; GCBA also drops the numbered "Qué hicimos"
  // reading for a fully plain one, matching its sober subject matter.
  // Keyed on the route's own slug (never reassigned — condition 14), not
  // on any Sanity field.
  if (slug === "zurich") {
    return (
      <>
        {breadcrumbScript}
        <CaseStudyLayout caseStudy={layoutData} visual={<DataPattern variant="grid-only" className="h-full w-full" />} />
      </>
    );
  }

  if (slug === "impacto-cercano") {
    return (
      <>
        {breadcrumbScript}
        <CaseStudyLayout
          caseStudy={layoutData}
          visual={<DataPattern variant="territory" gridOverlay className="h-full w-full" />}
        />
      </>
    );
  }

  if (slug === "gcba-violencia-genero") {
    return (
      <>
        {breadcrumbScript}
        <CaseStudyLayout caseStudy={layoutData} whatWeDidStyle="plain" />
      </>
    );
  }

  return (
    <>
      {breadcrumbScript}
      <CaseStudyLayout caseStudy={layoutData} />
    </>
  );
}
