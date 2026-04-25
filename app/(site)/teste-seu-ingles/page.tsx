import type { Metadata } from "next"
import { siteConfig } from "@/lib/site-config"
import { JsonLd } from "@/components/seo/json-ld"
import {
  getBreadcrumbSchema,
  generateWebPageSchema,
} from "@/lib/seo"
import { TesteHero } from "@/components/teste/teste-hero"
import { TesteQuoteCard } from "@/components/teste/teste-quote-card"
import { TesteCtaForm } from "@/components/teste/teste-cta-form"
import { TesteWhy } from "@/components/teste/teste-why"
import { TesteExpect } from "@/components/teste/teste-expect"
import { TesteWho } from "@/components/teste/teste-who"
import { TesteHow } from "@/components/teste/teste-how"
import { TesteDiscover } from "@/components/teste/teste-discover"
import { TesteFaq } from "@/components/teste/teste-faq"
import { PageBreadcrumbs } from "@/components/layout/page-breadcrumbs"

export const metadata: Metadata = {
  title: "Teste de N\u00edvel de Ingl\u00eas Online Gratuito | IZ English School",
  description:
    "Descubra seu n\u00edvel de ingl\u00eas com nosso teste online gratuito. Avalia\u00e7\u00e3o r\u00e1pida e precisa para profissionais que usam ingl\u00eas no trabalho. Resultado imediato alinhado ao CEFR.",
  alternates: {
    canonical: `${siteConfig.url}/teste-seu-ingles`,
  },
  openGraph: {
    title: "Teste de N\u00edvel de Ingl\u00eas Online Gratuito | IZ English",
    description:
      "Descubra seu n\u00edvel de ingl\u00eas com nosso teste online gratuito. Avalia\u00e7\u00e3o r\u00e1pida e precisa alinhada ao CEFR para profissionais.",
    url: `${siteConfig.url}/teste-seu-ingles`,
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: "Teste de N\u00edvel de Ingl\u00eas Online Gratuito | IZ English",
    description:
      "Descubra seu n\u00edvel de ingl\u00eas gratuitamente. Teste r\u00e1pido, preciso e alinhado ao CEFR.",
  },
  robots: {
    index: true,
    follow: true,
  },
  keywords: [
    "teste de ingl\u00eas online",
    "teste de n\u00edvel de ingl\u00eas",
    "teste de ingl\u00eas gratuito",
    "teste de profici\u00eancia em ingl\u00eas",
    "nivelamento de ingl\u00eas",
    "teste CEFR",
    "ingl\u00eas profissional",
    "n\u00edvel de ingl\u00eas para trabalho",
    "IZ English School",
  ],
}

export default function TesteSeuInglesPage() {
  const breadcrumbItems = [
    { name: "Home", url: siteConfig.url },
    { name: "Teste seu Ingl\u00eas", url: `${siteConfig.url}/teste-seu-ingles` },
  ]

  const quizSchema = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: "Teste de N\u00edvel de Ingl\u00eas Online Gratuito",
    description:
      "Teste de nivelamento de ingl\u00eas online e gratuito para profissionais. Descubra seu n\u00edvel de ingl\u00eas em 10 minutos com resultado imediato alinhado ao CEFR.",
    url: `${siteConfig.url}/teste-seu-ingles`,
    educationalLevel: "beginner, intermediate, advanced",
    inLanguage: "pt-BR",
    isAccessibleForFree: true,
    provider: {
      "@type": "EducationalOrganization",
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      sameAs: ["https://www.instagram.com/iz.englishschool"],
    },
    about: {
      "@type": "Language",
      name: "English",
    },
    assesses: [
      "Grammar",
      "Vocabulary",
      "Reading Comprehension",
      "Text Interpretation",
    ],
  }

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Teste de N\u00edvel de Ingl\u00eas Gratuito",
    description:
      "Avalia\u00e7\u00e3o online e gratuita do n\u00edvel de ingl\u00eas para profissionais. Resultado imediato com diagn\u00f3stico alinhado ao CEFR.",
    provider: {
      "@type": "EducationalOrganization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    serviceType: "Language Proficiency Test",
    areaServed: "BR",
    isRelatedTo: {
      "@type": "Course",
      name: "Aulas de Ingl\u00eas Profissional",
      provider: {
        "@type": "EducationalOrganization",
        name: siteConfig.name,
      },
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
    },
  }

  return (
    <>
      <JsonLd schema={getBreadcrumbSchema(breadcrumbItems)} />
      <JsonLd
        schema={generateWebPageSchema(
          "Teste de N\u00edvel de Ingl\u00eas Online Gratuito - IZ English School",
          "Descubra seu n\u00edvel de ingl\u00eas com nosso teste online gratuito para profissionais.",
          `${siteConfig.url}/teste-seu-ingles`
        )}
      />
      <JsonLd schema={quizSchema} />
      <JsonLd schema={serviceSchema} />

      <PageBreadcrumbs
        variant="purple"
        items={[
          { label: "Home", href: "/" },
          { label: "Teste seu Ingl\u00eas" },
        ]}
      />

      <TesteHero />
      <TesteQuoteCard />
      <TesteCtaForm />
      <TesteWhy />
      <TesteExpect />
      <TesteWho />
      <TesteHow />
      <TesteDiscover />
      <TesteFaq />
    </>
  )
}
