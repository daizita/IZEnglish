"use client"
import { useEffect, useRef } from "react"

export function ContactFormSection() {
  const formContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = formContainerRef.current
    if (!container) return

    container.innerHTML = ""

    delete (window as any).amo_forms_params
    delete (window as any).amo_forms_load
    delete (window as any).amo_forms_loaded

    const oldScript = document.getElementById("amoforms_script_1675043")
    if (oldScript) oldScript.remove()

    const initScript = document.createElement("script")
    initScript.textContent = `!function(a,m,o,c,r,m){a[o+c]=a[o+c]||{setMeta:function(p){this.params=(this.params||[]).concat([p])}},a[o+r]=a[o+r]||function(f){a[o+r].f=(a[o+r].f||[]).concat([f])},a[o+r]({id:"1675043",hash:"235759aa7c4bd1c0536c49c68a796b79",locale:"pt"}),a[o+m]=a[o+m]||function(f,k){a[o+m].f=(a[o+m].f||[]).concat([[f,k]])}}(window,0,"amo_forms_","params","load","loaded");`
    container.appendChild(initScript)

    const amoScript = document.createElement("script")
    amoScript.id = "amoforms_script_1675043"
    amoScript.async = true
    amoScript.charset = "utf-8"
    amoScript.src = `https://forms.kommo.com/forms/assets/js/amoforms.js?${Date.now()}`
    container.appendChild(amoScript)

    return () => {
      container.innerHTML = ""
      delete (window as any).amo_forms_params
      delete (window as any).amo_forms_load
      delete (window as any).amo_forms_loaded
      const s = document.getElementById("amoforms_script_1675043")
      if (s) s.remove()
    }
  }, [])

  return (
    <section className="bg-[#5A4797] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <div className="overflow-hidden rounded-[3rem] bg-[#1f1035] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div className="text-center lg:text-left">
              <h2 className="font-display text-4xl leading-[1.05] text-[#D6DD85] sm:text-5xl lg:text-6xl">
                {"Quer"}
                <br />
                {"agendar"}
                <br />
                {"uma"}
                <br />
                {"conversa?"}
              </h2>
              <p className="mt-6 text-[18px] leading-relaxed text-white/80 lg:text-[25px]">
                {"Envie uma mensagem"}
                <br />
                {"que nossa equipe"}
                <br />
                {"entrará em contato o"}
                <br />
                {"mais breve possível."}
              </p>
            </div>
            <div
              ref={formContainerRef}
              className="min-h-[400px] overflow-visible rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
