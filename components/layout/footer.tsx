"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"

const exploreLinks = [
  { label: "HOME", href: "/" },
  { label: "SOBRE", href: "/sobre" },
  { label: "CONTATO", href: "/contato" },
  { label: "BLOG", href: "/blog" },
]

export function Footer() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const isSobre = pathname === "/sobre"
  const isBlog = pathname === "/blog" || pathname.startsWith("/blog/")
  const currentYear = new Date().getFullYear()

  const footerBg = isHome
    ? "bg-white"
    : isSobre || isBlog
      ? "bg-[#1F1035]"
      : "bg-[#5A4797]"

  const footerShape =
    isSobre || isBlog ? "mt-8 rounded-t-[3rem]" : ""

  return (
    <footer
      className={`${footerBg} ${footerShape}`}
      role="contentinfo"
    >
      <div className="mx-auto max-w-[1100px] px-6 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="flex flex-col items-center gap-8 font-sans-bold md:flex-row md:items-start md:justify-center md:gap-10">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="relative mx-auto block h-28 w-44 md:mx-0"
              aria-label="IZ English School - Ir para página inicial"
            >
              <Image
                src={
                  isHome
                    ? "/images/logo-footer-escola-ingles-iz-english.jpg"
                    : "/images/logo-footer-escola-ingles-iz-english.png"
                }
                alt="IZ English School"
                fill
                className="object-contain object-center md:object-left"
              />
            </Link>
          </div>

          {/* Navigation with vertical divider */}
          <div className="flex items-start gap-6">
            {/* Vertical spacer: green, shorter, positioned lower */}
            <div
              className="hidden h-20 w-[6px] shrink-0 rounded-full bg-[#D6DD85] md:block md:mt-5"
              aria-hidden
            />
            <div>
              <p
                className={`footer-heading ${
                  isHome
                    ? "font-sans-bold text-[20px] font-bold uppercase tracking-widest text-[#5A4797]"
                    : "font-sans-bold text-[20px] font-bold uppercase tracking-widest text-[#D6DD85]"
                }`}
              >
                {'EXPLORE NOSSO SITE'}
              </p>
              <ul className="mt-3 flex flex-col gap-0">
                {exploreLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={
                        isHome
                          ? "block min-h-11 py-2.5 text-[18px] font-bold uppercase tracking-wide text-[#1F1035] transition-colors hover:text-[#5A4797] sm:min-h-0 sm:py-1.5 sm:text-[20px]"
                          : "block min-h-11 py-2.5 text-[18px] font-bold uppercase tracking-wide text-white transition-colors hover:text-[#D6DD85] sm:min-h-0 sm:py-1.5 sm:text-[20px]"
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact info */}
          <div>
            <p
              className={`footer-heading ${
                isHome
                  ? "font-sans-bold text-[20px] font-bold uppercase tracking-widest text-[#5A4797]"
                  : "font-sans-bold text-[20px] font-bold uppercase tracking-widest text-[#D6DD85]"
              }`}
            >
              {'TESTE SEU NÍVEL'}
              <br />
              {'DE INGLÊS'}
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              <li>
                <a
                  href="mailto:contato@izenglish.com.br"
                  className={
                    isHome
                      ? "text-[20px] text-[#1F1035] underline underline-offset-2 transition-colors hover:text-[#5A4797]"
                      : "text-[20px] text-white underline underline-offset-2 transition-colors hover:text-[#D6DD85]"
                  }
                >
                  {'contato@izenglish.com.br'}
                </a>
              </li>
              <li>
                <a
                  href="tel:+5551991331414"
                  className={
                    isHome
                      ? "text-[20px] text-[#1F1035] transition-colors hover:text-[#5A4797]"
                      : "text-[20px] text-white transition-colors hover:text-[#D6DD85]"
                  }
                >
                  {'+55 51 9133-1414'}
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/iz.englishschool"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    isHome
                      ? "text-[20px] text-[#1F1035] transition-colors hover:text-[#5A4797]"
                      : "text-[20px] text-white transition-colors hover:text-[#D6DD85]"
                  }
                >
                  {'@iz.englishschool'}
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/izenglish/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    isHome
                      ? "text-[20px] text-[#1F1035] transition-colors hover:text-[#5A4797]"
                      : "text-[20px] text-white transition-colors hover:text-[#D6DD85]"
                  }
                >
                  {'LinkedIn'}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom line */}
        <div
          className={
            isHome
              ? "mt-10 border-t border-[#e5e7eb] pt-6 font-sans text-[14px]"
              : "mt-10 border-t border-white/20 pt-6 font-sans text-[14px]"
          }
        >
          <p
            className={
              isHome
                ? "text-center text-[14px] text-[#6b7280]"
                : "text-center text-[14px] text-white/60"
            }
          >
            {`© ${currentYear} IZ English School. Todos os direitos reservados.`}
          </p>
          <p
            className={
              isHome
                ? "mt-1 text-center text-[14px] text-[#6b7280]"
                : "mt-1 text-center text-[14px] text-white/60"
            }
          >
            {'Site desenvolvido e otimizado por '}
            <a
              href="https://360mkthub.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={
                isHome
                  ? "text-[14px] text-[#6b7280] underline underline-offset-2 transition-colors hover:text-[#5A4797]"
                  : "text-[14px] text-white/60 underline underline-offset-2 transition-colors hover:text-[#D6DD85]"
              }
            >
              {'360MKTHub'}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
