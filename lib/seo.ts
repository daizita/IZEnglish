import type { WPPost, BreadcrumbItem } from "./types"
import { siteConfig } from "./site-config"

// =============================================================================
// JSON-LD Schema Generators
// =============================================================================

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    description: siteConfig.description,
  }
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "pt-BR",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/blog?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  }
}

export function generateArticleSchema(post: WPPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: stripHtml(post.excerpt),
    url: `${siteConfig.url}/blog/${post.slug}`,
    datePublished: post.date,
    dateModified: post.modified,
    author: {
      "@type": "Person",
      name: post.author.node.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/blog/${post.slug}`,
    },
    ...(post.featuredImage && {
      image: {
        "@type": "ImageObject",
        url: post.featuredImage.node.sourceUrl,
        width: post.featuredImage.node.mediaDetails.width,
        height: post.featuredImage.node.mediaDetails.height,
      },
    }),
  }
}

export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function generateCollectionPageSchema(
  title: string,
  description: string,
  url: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  }
}

export function generateWebPageSchema(
  title: string,
  description: string,
  url: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  }
}

export function generateServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Aulas de inglês para profissionais",
    description:
      "Aulas de inglês personalizadas e ao vivo para profissionais que precisam se comunicar no ambiente de trabalho. Foco em reuniões, apresentações, entrevistas e comunicação corporativa.",
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/logo.png`,
    },
    url: `${siteConfig.url}/sobre`,
    inLanguage: "pt-BR",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
    },
  }
}

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    telephone: "+55 51 91331-4141",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      url: "https://wa.me/555191331414",
      availableLanguage: "Portuguese",
      areaServed: "BR",
    },
  }
}

// =============================================================================
// JSON-LD helpers (get*) — alinhados a siteConfig e uso em JsonLd
// =============================================================================

const ORGANIZATION_STRUCTURED_DESCRIPTION =
  "Escola de inglês online para profissionais que precisam usar o idioma em reuniões, apresentações e no ambiente corporativo."

function organizationLogoUrl() {
  const path = siteConfig.logoPath ?? "/icon.png"
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LanguageSchool",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: organizationLogoUrl(),
    description: ORGANIZATION_STRUCTURED_DESCRIPTION,
    telephone: siteConfig.telephone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressCountry: "BR",
    },
    sameAs: siteConfig.sameAs,
  }
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return generateBreadcrumbSchema(items)
}

export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dani Contessa",
    jobTitle: "Professora de Inglês",
    description:
      "Professora de inglês há mais de 15 anos, fundadora da IZ English School.",
    worksFor: {
      "@type": "LanguageSchool",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    sameAs: siteConfig.sameAs,
  }
}

export function getCourseSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Inglês para Profissionais",
    description:
      "Aprenda o inglês que você vai usar em reuniões, apresentações, feedbacks, calls com clientes gringos e entrevistas de emprego.",
    provider: {
      "@type": "LanguageSchool",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      inLanguage: "pt-BR",
    },
  }
}

/** Mesmas perguntas/respostas usadas em `getFaqSchema` e na FAQ visível da home. */
export const STRUCTURED_FAQ_ITEMS: ReadonlyArray<{
  question: string
  answer: string
}> = [
  {
    question: "As aulas da IZ English são online?",
    answer: "Sim, todas as aulas são 100% online e ao vivo.",
  },
  {
    question: "Preciso ter base em inglês para começar?",
    answer: "Não. Atendemos todos os níveis, do básico ao avançado.",
  },
  {
    question: "Qual é o foco das aulas?",
    answer:
      "Inglês para o ambiente profissional: reuniões, apresentações, e-mails e conversas com estrangeiros.",
  },
  {
    question: "Como funciona a aula experimental gratuita?",
    answer:
      "É gratuita, dura cerca de 1 hora, e serve para entender seu nível e seus objetivos profissionais.",
  },
]

export function getFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: STRUCTURED_FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }
}

export function getArticleSchema({
  title,
  description,
  url,
  datePublished,
  dateModified,
  imageUrl,
}: {
  title: string
  description: string
  url: string
  datePublished: string
  dateModified?: string
  imageUrl?: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: {
      "@type": "Person",
      name: "Dani Contessa",
    },
    publisher: {
      "@type": "LanguageSchool",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: organizationLogoUrl(),
      },
    },
    ...(imageUrl && {
      image: { "@type": "ImageObject", url: imageUrl },
    }),
  }
}

// =============================================================================
// Utility Helpers
// =============================================================================

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "").trim()
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("pt-BR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function truncateText(text: string, maxLength: number = 160): string {
  const stripped = stripHtml(text)
  if (stripped.length <= maxLength) return stripped
  return stripped.substring(0, maxLength).trimEnd() + "..."
}
