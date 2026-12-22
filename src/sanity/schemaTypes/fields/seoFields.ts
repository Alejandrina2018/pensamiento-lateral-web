import { defineField } from "sanity";
import type { FieldDefinition } from "sanity";

/**
 * Shared SEO fields (CLAUDE.md #27/#28) — spread into a document's
 * `fields` array, not a standalone object type, since there's no shared
 * editorial meaning beyond "these travel together." Consumed by
 * `generateMetadata` on `/insights/[slug]` and `/casos/[slug]` (Etapa
 * 2.1) — title/description/ogImage/canonicalOverride, when set here,
 * take priority over each page's own fallback.
 */
export const seoFields: FieldDefinition[] = [
  defineField({
    name: "seoTitle",
    title: "SEO — Title override",
    type: "string",
    group: "seo",
  }),
  defineField({
    name: "seoDescription",
    title: "SEO — Meta description",
    type: "text",
    rows: 2,
    group: "seo",
  }),
  defineField({
    name: "ogImage",
    title: "SEO — Open Graph image",
    type: "imageWithAlt",
    group: "seo",
  }),
  defineField({
    name: "canonicalOverride",
    title: "SEO — Canonical URL override",
    type: "url",
    validation: (Rule) => Rule.uri({ scheme: ["http", "https"] }),
    group: "seo",
  }),
];
