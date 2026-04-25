"use client"

import { useEffect, useRef } from "react"
import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site-config"

export function TrialSection() {
  const formContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = formContainerRef.current
    if (!container) return

    // Limpar scripts anteriores do container
    container.innerHTML = ""

    // Limpar variáveis globais do Kommo para forçar re-inicialização
    delete (window as any).amo_forms_params
    delete (window as any).amo_forms_load
    delete (window as any).amo_forms_loaded

    // Remover script loader anterior do DOM global se existir
    const oldScript = document.getElementById("amoforms_script_1631463")
    if (oldScript) oldScript.remove()

    const initScript = document.createElement("script")
    initScript.textContent = `!function(a,m,o,c,r,m){a[o+c]=a[o+c]||{setMeta:function(p){this.params=(this.params||[]).concat([p])}},a[o+r]=a[o+r]||function(f){a[o+r].f=(a[o+r].f||[]).concat([f])},a[o+r]({id:"1631463",hash:"5771f25dacb7217215b6029ea6ad1691",locale:"pt"}),a[o+m]=a[o+m]||function(f,k){a[o+m].f=(a[o+m].f||[]).concat([[f,k]])}}(window,0,"amo_forms_","params","load","loaded");`
    container.appendChild(initScript)

    const amoScript = document.createElement("script")
    amoScript.id = "amoforms_script_1631463"
    amoScript.async = true
    amoScript.charset = "utf-8"
    amoScript.src = `https://forms.kommo.com/forms/assets/js/amoforms.js?${Date.now()}`
    container.appendChild(amoScript)

    return () => {
      container.innerHTML = ""
      delete (window as any).amo_forms_params
      delete (window as any).amo_forms_load
      delete (window as any).amo_forms_loaded
      const s = document.getElementById("amoforms_script_1631463")
      if (s) s.remove()
    }
  }, [])

  return (
    <section
      className="py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: "#1a1035" }}
      aria-labelledby="trial-heading"
    >
      <div className="mx-auto max-w-[1060px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-stretch lg:gap-12">

          {/* Left side - Kommo form embed */}
          <div
            ref={formContainerRef}
            className="order-2 flex min-h-[520px] flex-shrink-0 flex-col overflow-hidden lg:order-1 lg:w-[420px]"
          >
            {/* Kommo form renders here via external script */}
          </div>

          {/* Right side - Text content */}
          <div className="order-1 flex flex-1 flex-col justify-center lg:order-2">
            <h2
              id="trial-heading"
              className="font-display text-4xl leading-tight text-white text-center sm:text-5xl lg:text-left"
            >
              {'Agende sua '}
              <span className="text-[#8b7cc8]">{'aula'}</span>
              <br />
              <span className="text-[#8b7cc8]">{'experimental'}</span>
              {' '}
              {'100% gratuita!'}
            </h2>

            <p className="mt-4 text-[20px] leading-relaxed text-white/80 text-center lg:text-left">
              {'J\u00e1 estudou ingl\u00eas, '}
              <strong className="font-bold text-white">{'mas trava'}</strong>
              {' quando precisa liderar uma reuni\u00e3o,'}
              <br />
              {'apresentar resultados ou trocar com times internacionais?'}
            </p>

            {/* Dashed border box */}
            <div
              className="mt-8 rounded-xl border-2 border-dashed px-6 py-5"
              style={{ borderColor: "#D6DD85" }}
            >
              <p className="mb-3 font-sans-bold text-[20px] uppercase tracking-widest text-[#D6DD85] underline decoration-[#D6DD85] underline-offset-4">
                {'O QUE VOC\u00ca VAI EXPERIMENTAR NESSA AULA?'}
              </p>
              <ul className="space-y-1.5 text-[20px] leading-relaxed text-white/90">
                <li>
                  {'* Aula ao vivo com '}
                  <strong className="font-bold text-white">{'foco total nas suas necessidades'}</strong>
                </li>
                <li>
                  {'* '}
                  <strong className="font-bold text-white">{'Diagn\u00f3stico'}</strong>
                  {' do seu n\u00edvel + principais travas de comunica\u00e7\u00e3o no trabalho'}
                </li>
                <li>
                  {'* '}
                  <strong className="font-bold text-white">{'Corre\u00e7\u00f5es ao vivo'}</strong>
                  {' com feedback t\u00e9cnico e humano'}
                </li>
                <li>
                  {'* '}
                  <strong className="font-bold text-white">{'Recomenda\u00e7\u00f5es pr\u00e1ticas'}</strong>
                  {' para evoluir com clareza e estrat\u00e9gia'}
                </li>
              </ul>
            </div>

            {/* Bottom CTA */}
            <div className="mt-8 text-center lg:text-left">
              <p className="font-display text-[28px] leading-tight text-[#D6DD85]">
                {'Vagas limitadas por semana!'}
              </p>
              <p className="font-display text-[28px] leading-tight text-white">
                {'Clique no bot\u00e3o abaixo e reserve seu hor\u00e1rio'}
              </p>
            </div>

            <div className="mt-5">
              <WhatsappCtaButton
                message={DEFAULT_WHATSAPP_MESSAGE}
                className="mx-auto mt-6 flex min-h-12 items-center justify-center rounded-full bg-[#D6DD85] px-5 py-3.5 font-display text-[18px] text-[#1a1035] transition-colors hover:bg-[#c5cc78] touch-manipulation sm:min-h-0 sm:px-6 sm:py-3 sm:text-[22px] lg:mx-0 lg:mt-0 lg:inline-flex lg:text-[25px]"
              >
                {'Agendar aula experimental'}
              </WhatsappCtaButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
