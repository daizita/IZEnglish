"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { MobileNav } from "./mobile-nav"

const navItems = [
  { label: "HOME", href: "/" },
  { label: "SOBRE", href: "/sobre" },
  { label: "CONTATO", href: "/contato" },
  { label: "BLOG", href: "/blog" },
  { label: "TESTE SEU INGLÊS", href: "/teste-seu-ingles" },
]

export function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full bg-iz-navy">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="relative h-10 w-40 shrink-0"
          aria-label="IZ English School - Ir para pagina inicial"
        >
          <Image
            src="/images/logo-header-escola-ingles-iz-english.png"
            alt="IZ English School"
            fill
            className="object-contain object-left"
            priority
          />
        </Link>

        <nav className="hidden lg:block" aria-label="Navegacao principal">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`relative px-3 py-2 font-sans-bold text-[18px] tracking-wider transition-colors ${
                      isActive
                        ? "text-[#D6DD85]"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-3 right-3 h-0.5 bg-[#D6DD85] transition-transform origin-left ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <MobileNav items={navItems} siteName="IZ English School" />
      </div>
    </header>
  )
}
