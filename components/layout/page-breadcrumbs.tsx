import React from "react"
import Link from "next/link"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

type PageBreadcrumbItem = {
  label: string
  href?: string
}

type PageBreadcrumbsProps = {
  items: PageBreadcrumbItem[]
  /**
   * Define o esquema de cores de acordo com o fundo da página.
   * - "purple": fundo roxo, texto branco
   * - "white": fundo branco, texto #1a1035
   */
  variant?: "purple" | "white"
}

export function PageBreadcrumbs({
  items,
  variant = "white",
}: PageBreadcrumbsProps) {
  const isPurple = variant === "purple"

  const containerClasses = isPurple ? "bg-[#5a4797]" : "bg-white"
  const baseTextColor = isPurple ? "text-white" : "text-[#1a1035]"
  const mutedTextColor = isPurple ? "text-white/70" : "text-[#1a1035]/70"
  const currentTextColor = isPurple ? "text-white" : "text-[#1a1035]"

  return (
    <div className={`${containerClasses} px-4 pt-4 sm:px-6`}>
      <div className="mx-auto flex max-w-[1100px]">
        <Breadcrumb aria-label="breadcrumb" className="w-full">
          <BreadcrumbList className={`text-base ${mutedTextColor}`}>
            {items.map((item, index) => {
              const isLast = index === items.length - 1

              return (
                <React.Fragment key={item.label}>
                  <BreadcrumbItem>
                    {!isLast && item.href ? (
                      <BreadcrumbLink
                        asChild
                        className={`${baseTextColor} transition-colors hover:opacity-80`}
                      >
                        <Link href={item.href}>{item.label}</Link>
                      </BreadcrumbLink>
                    ) : (
                      <BreadcrumbPage className={currentTextColor}>
                        {item.label}
                      </BreadcrumbPage>
                    )}
                  </BreadcrumbItem>
                  {!isLast && (
                    <BreadcrumbSeparator className={baseTextColor} />
                  )}
                </React.Fragment>
              )
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  )
}

