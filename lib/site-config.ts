import type { SiteConfig } from "./types"

/** Número público (somente dígitos, sem +) para wa.me — veja NEXT_PUBLIC_WHATSAPP_NUMBER */
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "555191331414"

export const DEFAULT_WHATSAPP_MESSAGE =
  "Oi! Vim do site e quero mais informações sobre as aulas de inglês."

export const WHATSAPP_TESTE_MESSAGE =
  "Oi, vim do site e quero fazer o teste de nivelamento."

export const WHATSAPP_BIO_MESSAGE =
  "Olá! Vim do Insta e quero saber mais informações."

export const siteConfig: SiteConfig = {
  name: "IZ English School",
  description:
    "Aprenda inglês para reuniões, calls e apresentações com professores especializados em inglês corporativo. Aulas online ao vivo, individuais ou em grupo.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://izenglish.com.br",
  locale: "pt_BR",
  ogImage: "/og-default.jpg",
  telephone: "+5551913314140",
  email: "contato@izenglish.com.br",
  sameAs: [
    "https://www.instagram.com/iz.englishschool",
    "https://www.linkedin.com/company/izenglish/",
  ],
  logoPath: "/images/logo-header-escola-ingles-iz-english.png",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-M6K3HWVT",
}
