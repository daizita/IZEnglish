import type { Metadata } from "next"
import { siteConfig } from "@/lib/site-config"
import { HomePageContent } from "@/components/home/home-page-content"

const homeDescription =
  "Aprenda inglês para reuniões, calls e apresentações com professores especializados em inglês corporativo. Aulas online ao vivo, individuais ou em grupo."

export const metadata: Metadata = {
  title: {
    absolute: "Aulas de Inglês para Profissionais | IZ English School",
  },
  description: homeDescription,
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: "Aulas de Inglês para Profissionais | IZ English School",
    description: homeDescription,
    url: siteConfig.url,
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: "Aulas de Inglês para Profissionais | IZ English School",
    description: homeDescription,
  },
}

export default function HomePage() {
  return <HomePageContent />
}
