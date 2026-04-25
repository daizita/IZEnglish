export type KommoWhatsappClickInput = {
  pageUrl: string
  pageTitle: string | null
  sourceRoute: string | null
  whatsappNumber: string
  message: string | null
  utms?: {
    utm_source?: string | null
    utm_medium?: string | null
    utm_campaign?: string | null
    utm_content?: string | null
    utm_term?: string | null
    utm_referrer?: string | null
    referrer?: string | null
    gclid?: string | null
    gclientid?: string | null
    fbclid?: string | null
  }
}

type KommoLeadPayload = {
  name: string
  pipeline_id: number
  status_id: number
}

/**
 * Cria um lead na Kommo após clique em WhatsApp (server-only).
 * Nunca logar o token. Em produção, erros são silenciados (retorna false).
 */
export async function createLeadFromWhatsappClick(
  input: KommoWhatsappClickInput
): Promise<boolean> {
  const token = process.env.KOMMO_LONG_LIVED_TOKEN
  const subdomain = process.env.KOMMO_SUBDOMAIN
  const pipelineRaw = process.env.KOMMO_PIPELINE_ID
  const statusRaw = process.env.KOMMO_STATUS_ID

  if (!token || !subdomain || !pipelineRaw || !statusRaw) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "[kommo] Missing KOMMO_LONG_LIVED_TOKEN, KOMMO_SUBDOMAIN, KOMMO_PIPELINE_ID or KOMMO_STATUS_ID"
      )
    }
    return false
  }

  const pipeline_id = Number(pipelineRaw)
  const status_id = Number(statusRaw)
  if (!Number.isFinite(pipeline_id) || !Number.isFinite(status_id)) {
    if (process.env.NODE_ENV === "development") {
      console.warn("[kommo] Invalid KOMMO_PIPELINE_ID or KOMMO_STATUS_ID")
    }
    return false
  }

  const nameBase =
    input.sourceRoute || input.pageTitle || input.pageUrl || "site"
  const body: KommoLeadPayload[] = [
    {
      name: `Lead via WhatsApp — ${nameBase}`,
      pipeline_id,
      status_id,
      // TODO: quando tivermos o field_id correto do campo de URL da página no lead,
      // incluir custom_fields_values com a URL (ex.: input.pageUrl).
      // TODO: opcionalmente mapear input.utms para campos tracking_data da Kommo (utm_*, gclid, etc.).
    },
  ]

  try {
    const res = await fetch(
      `https://${subdomain}.kommo.com/api/v4/leads`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    )

    if (!res.ok) {
      if (process.env.NODE_ENV === "development") {
        const text = await res.text().catch(() => "")
        console.error("[kommo] Lead create failed", res.status, text)
      }
      return false
    }

    return true
  } catch (e) {
    if (process.env.NODE_ENV === "development") {
      console.error("[kommo] Lead create error", e)
    }
    return false
  }
}
