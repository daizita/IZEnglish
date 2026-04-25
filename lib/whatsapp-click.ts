"use client"

import { WHATSAPP_NUMBER } from "@/lib/site-config"

/** Mantém `whatsappClickInFlight` ativo por um curto período após abrir o wa.me (evita duplo clique). */
const WHATSAPP_CLICK_GUARD_MS = 350

let whatsappClickInFlight = false

function digitsOnly(phone: string): string {
  return phone.replace(/\D/g, "")
}

function openWhatsappInNewTab(whatsappNumber: string, message: string | null) {
  const num = digitsOnly(whatsappNumber)
  const url = `https://wa.me/${num}?text=${encodeURIComponent(message ?? "")}`
  const a = document.createElement("a")
  a.href = url
  a.target = "_blank"
  a.rel = "noopener noreferrer"
  a.style.display = "none"
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

export type HandleWhatsappClickOptions = {
  whatsappNumber?: string
  message: string | null
}

/**
 * Abre o WhatsApp (wa.me). Não lança exceção para o chamador.
 */
export async function handleWhatsappClick(
  options: HandleWhatsappClickOptions
): Promise<void> {
  if (typeof window === "undefined") return
  if (whatsappClickInFlight) return

  const whatsappNumber = options.whatsappNumber ?? WHATSAPP_NUMBER
  if (!whatsappNumber) {
    openWhatsappInNewTab("", options.message)
    return
  }

  whatsappClickInFlight = true
  try {
    openWhatsappInNewTab(whatsappNumber, options.message)
    await new Promise<void>((resolve) =>
      window.setTimeout(resolve, WHATSAPP_CLICK_GUARD_MS)
    )
  } finally {
    whatsappClickInFlight = false
  }
}
