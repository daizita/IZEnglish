"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MobileNavProps {
  items: Array<{ label: string; href: string }>
  siteName: string
}

export function MobileNav({ items, siteName }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="lg:hidden">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="text-white hover:bg-iz-navy-light hover:text-white"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="absolute left-0 right-0 top-16 z-50 border-b border-iz-navy-light bg-iz-navy"
          role="dialog"
          aria-label={`Menu de navegacao - ${siteName}`}
        >
          <nav aria-label="Navegacao mobile">
            <ul className="flex flex-col px-4 py-4">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-12 items-center py-3 font-sans-bold text-[18px] tracking-wider text-white/80 transition-colors hover:text-white touch-manipulation"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </div>
  )
}
