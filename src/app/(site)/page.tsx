import type { Metadata } from "next";
import Hero from "@/sections/home/Hero";
import ClientCredentials from "@/sections/home/ClientCredentials";
import ServiceIntro from "@/sections/home/ServiceIntro";
import MethodTimeline from "@/sections/home/MethodTimeline";
import AudienceSplit from "@/sections/home/AudienceSplit";
import FeaturedCases from "@/sections/home/FeaturedCases";
import AboutSection from "@/sections/home/AboutSection";
import FeaturedInsights from "@/sections/home/FeaturedInsights";
import ContactSection from "@/sections/home/ContactSection";
import { buildMetadata } from "@/lib/seo";

// Approved SEO copy for Home (Etapa 2.1) — Investigación + Datos stay the
// core of the title on purpose, per CLAUDE.md's positioning hierarchy;
// Automatizaciones/IA is deliberately left out so Google doesn't read PL
// as an AI consultancy.
export const metadata: Metadata = buildMetadata({
  title: "Pensamiento Lateral | Investigación y Datos en Argentina",
  description:
    "Consultora argentina de investigación social y de mercado, datos y BI. Comprendemos contextos para transformar evidencia en decisiones y acciones.",
  path: "/",
});

// Section order per CLAUDE.md #11.
export default function Home() {
  return (
    <>
      <Hero />
      <ClientCredentials />
      <ServiceIntro />
      <MethodTimeline />
      <AudienceSplit />
      <FeaturedCases />
      <AboutSection />
      <FeaturedInsights />
      <ContactSection />
    </>
  );
}
