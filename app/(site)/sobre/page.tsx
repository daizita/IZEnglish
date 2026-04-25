import type { Metadata } from "next"
import { AboutHero } from "@/components/sobre/about-hero"
import { AboutApproach } from "@/components/sobre/about-approach"
import { AboutMethodology } from "@/components/sobre/about-methodology"
import { AboutStudents } from "@/components/sobre/about-students"
import { PageBreadcrumbs } from "@/components/layout/page-breadcrumbs"
import { JsonLd } from "@/components/seo/json-ld"
import { getBreadcrumbSchema, getPersonSchema } from "@/lib/seo"
import { siteConfig } from "@/lib/site-config"

const sobreDescription =
  "Conheça a IZ English School: metodologia criada pela Teacher Dani Contessa para profissionais que precisam do inglês no dia a dia do trabalho. Mais de 500 alunos."

export const metadata: Metadata = {
  title: {
    absolute: "Sobre a IZ English | Escola de Inglês para Profissionais",
  },
  description: sobreDescription,
  alternates: {
    canonical: `${siteConfig.url}/sobre`,
  },
  openGraph: {
    title: "Sobre a IZ English | Escola de Inglês para Profissionais",
    description: sobreDescription,
    url: `${siteConfig.url}/sobre`,
    type: "website",
  },
}

export default function SobrePage() {
  return (
    <>
      <JsonLd
        schema={[
          getBreadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Sobre", url: `${siteConfig.url}/sobre` },
          ]),
          getPersonSchema(),
        ]}
      />
      <PageBreadcrumbs
        variant="white"
        items={[
          { label: "Home", href: "/" },
          { label: "Sobre" },
        ]}
      />
      <AboutHero />
      <AboutApproach />
      <AboutMethodology />
      <AboutStudents />
    </>
  )
}
