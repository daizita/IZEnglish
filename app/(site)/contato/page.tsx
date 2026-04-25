import type { Metadata } from "next"
import { siteConfig } from "@/lib/site-config"
import { JsonLd } from "@/components/seo/json-ld"
import {
  getBreadcrumbSchema,
  generateWebPageSchema,
} from "@/lib/seo"
import { ContactHero } from "@/components/contato/contact-hero"
import { ContactFormSection } from "@/components/contato/contact-form-section"
import { PageBreadcrumbs } from "@/components/layout/page-breadcrumbs"

const contatoDescription =
  "Entre em contato com a IZ English School e agende sua aula experimental gratuita. Inglês profissional para reuniões, calls e apresentações internacionais."

export const metadata: Metadata = {
  title: {
    absolute:
      "Contato | Agende sua Aula de Inglês Gratuita | IZ English School",
  },
  description: contatoDescription,
  alternates: {
    canonical: `${siteConfig.url}/contato`,
  },
  openGraph: {
    title: "Contato | Agende sua Aula de Inglês Gratuita | IZ English School",
    description: contatoDescription,
    url: `${siteConfig.url}/contato`,
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: "Contato | Agende sua Aula de Inglês Gratuita | IZ English School",
    description: contatoDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function ContatoPage() {
  const breadcrumbItems = [
    { name: "Home", url: siteConfig.url },
    { name: "Contato", url: `${siteConfig.url}/contato` },
  ]

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contato - IZ English School",
    description:
      "P\u00e1gina de contato da IZ English School. Agende uma aula experimental ou tire suas d\u00favidas sobre ingl\u00eas profissional.",
    url: `${siteConfig.url}/contato`,
    mainEntity: {
      "@type": "EducationalOrganization",
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      telephone: "+55 51 9133-1414",
      email: "contato@izenglish.com.br",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Porto Alegre",
        addressRegion: "RS",
        addressCountry: "BR",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+55-51-9133-1414",
        contactType: "customer service",
        availableLanguage: ["Portuguese", "English"],
        areaServed: "BR",
      },
      sameAs: [
        "https://www.instagram.com/iz.englishschool",
      ],
    },
  }

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: "+55 51 9133-1414",
    email: "contato@izenglish.com.br",
    image: `${siteConfig.url}/images/Logo-branco-escola-ingles-iz-english.jpg`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Porto Alegre",
      addressRegion: "RS",
      addressCountry: "BR",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
      opens: "08:00",
      closes: "20:00",
    },
  }

  return (
    <>
      <JsonLd schema={getBreadcrumbSchema(breadcrumbItems)} />
      <JsonLd schema={generateWebPageSchema(
        "Contato - IZ English School",
        "Entre em contato com a IZ English School. Agende sua aula experimental.",
        `${siteConfig.url}/contato`
      )} />
      <JsonLd schema={contactPageSchema} />
      <JsonLd schema={localBusinessSchema} />

      <PageBreadcrumbs
        variant="purple"
        items={[
          { label: "Home", href: "/" },
          { label: "Contato" },
        ]}
      />

      <ContactHero />
      <ContactFormSection />
    </>
  )
}
