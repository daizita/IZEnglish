import type { Metadata } from "next"
import { siteConfig } from "@/lib/site-config"
import { HomePageContent } from "@/components/home/home-page-content"

const lpDescription =
  "Aprenda inglês para reuniões, calls e apresentações com professores especializados em inglês corporativo. Aulas online ao vivo, individuais ou em grupo."

export const metadata: Metadata = {
  title: {
    absolute: "Landing Page | IZ English School",
  },
  description: lpDescription,
  alternates: {
    canonical: siteConfig.url,
  },
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
}

export default function LandingPage() {
  return <HomePageContent includeSchemas={false} />
}
