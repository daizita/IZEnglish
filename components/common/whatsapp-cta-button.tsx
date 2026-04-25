"use client"

import type { ButtonHTMLAttributes, ReactNode } from "react"
import { handleWhatsappClick } from "@/lib/whatsapp-click"
import { WHATSAPP_NUMBER } from "@/lib/site-config"

export type WhatsappCtaButtonProps = {
  message: string | null
  whatsappNumber?: string
  children: ReactNode
  className?: string
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick" | "children">

/**
 * Botão com aparência de CTA; no clique cria lead na Kommo e abre WhatsApp.
 */
export function WhatsappCtaButton({
  message,
  whatsappNumber = WHATSAPP_NUMBER,
  children,
  className,
  disabled,
  ...rest
}: WhatsappCtaButtonProps) {
  return (
    <button
      type="button"
      className={className}
      disabled={disabled}
      {...rest}
      onClick={async (e) => {
        e.preventDefault()
        await handleWhatsappClick({ whatsappNumber, message })
      }}
    >
      {children}
    </button>
  )
}
