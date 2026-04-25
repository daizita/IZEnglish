import type { Metadata } from "next"
import Image from "next/image"
import { siteConfig } from "@/lib/site-config"
import { BioLinksList, type BioLinkItem } from "./bio-links"

export const metadata: Metadata = {
  title: {
    absolute: "Bio | IZ English School",
  },
  description: "Links oficiais da IZ English School.",
  alternates: {
    canonical: `${siteConfig.url}/bio`,
  },
}

const bioLinks: BioLinkItem[] = [
  {
    kind: "external",
    label: "Site",
    href: "https://izenglish.com.br/?utm_source=instagram&utm_medium=social&utm_campaign=bio_instagram&utm_content=botao_site",
    dataCta: "bio-site",
  },
  {
    kind: "external",
    label: "Teste de inglês",
    href: "https://izenglish.com.br/teste-seu-ingles?utm_source=instagram&utm_medium=social&utm_campaign=bio_instagram&utm_content=botao_teste_ingles",
    dataCta: "bio-teste",
  },
  {
    kind: "whatsapp",
    label: "Faça sua matrícula",
    dataCta: "bio-matricula",
  },
  {
    kind: "external",
    label: "Blog",
    href: "https://izenglish.com.br/blog?utm_source=instagram&utm_medium=social&utm_campaign=bio_instagram&utm_content=botao_blog",
    dataCta: "bio-blog",
  },
  {
    kind: "whatsapp",
    label: "Tem dúvida, fala com a gente",
    dataCta: "bio-duvida",
  },
]

export default function BioPage() {
  return (
    <section className="min-h-screen bg-[#5a4797] px-4 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto flex min-h-[70vh] w-full max-w-[420px] flex-col items-center justify-center">
        <div className="relative h-14 w-[280px] sm:h-16 sm:w-[320px]">
          <Image
            src="/images/logo-header-escola-ingles-iz-english.png"
            alt="IZ English School"
            fill
            className="object-contain"
            priority
          />
        </div>
        <p className="mt-2 text-center font-sans text-base text-white/90">
          Links oficiais
        </p>

        <div className="mt-8 flex w-full flex-col gap-4">
          <BioLinksList items={bioLinks} />
        </div>
      </div>
    </section>
  )
}
