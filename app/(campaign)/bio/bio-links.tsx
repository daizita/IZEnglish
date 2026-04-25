"use client"

import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { WHATSAPP_BIO_MESSAGE } from "@/lib/site-config"

export type BioLinkItem =
  | {
      kind: "external"
      label: string
      href: string
      dataCta: string
    }
  | {
      kind: "whatsapp"
      label: string
      dataCta: string
    }

const btnClass =
  "inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#c5cc78] px-5 py-3.5 text-center font-display text-[22px] text-[#1f1035] transition-colors hover:bg-[#d6dd85] touch-manipulation"

export function BioLinksList({ items }: { items: BioLinkItem[] }) {
  return (
    <>
      {items.map((item) =>
        item.kind === "external" ? (
          <a
            key={item.dataCta}
            href={item.href}
            data-cta={item.dataCta}
            className={btnClass}
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.label}
          </a>
        ) : (
          <WhatsappCtaButton
            key={item.dataCta}
            data-cta={item.dataCta}
            className={btnClass}
            message={WHATSAPP_BIO_MESSAGE}
          >
            {item.label}
          </WhatsappCtaButton>
        )
      )}
    </>
  )
}
