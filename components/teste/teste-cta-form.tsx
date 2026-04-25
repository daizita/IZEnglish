"use client"

import { useRef, useEffect } from "react"

export function TesteCtaForm() {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const iframe = iframeRef.current
    if (!iframe) return

    const doc = iframe.contentDocument || iframe.contentWindow?.document
    if (!doc) return

    doc.open()
    doc.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { margin: 0; padding: 0; background: transparent; font-family: sans-serif; }
    .amoforms { margin: 0 !important; }
  </style>
</head>
<body>
  <script>
    !function(a,m,o,c,r,m){a[o+c]=a[o+c]||{setMeta:function(p){this.params=(this.params||[]).concat([p])}},a[o+r]=a[o+r]||function(f){a[o+r].f=(a[o+r].f||[]).concat([f])},a[o+r]({id:"1631463",hash:"5771f25dacb7217215b6029ea6ad1691",locale:"pt"}),a[o+m]=a[o+m]||function(f,k){a[o+m].f=(a[o+m].f||[]).concat([[f,k]])}}(window,0,"amo_forms_","params","load","loaded");
  <\/script>
  <script id="amoforms_script_1631463" async="async" charset="utf-8" src="https://forms.kommo.com/forms/assets/js/amoforms.js?1772393277"><\/script>
</body>
</html>`)
    doc.close()
  }, [])

  return (
    <section id="formulario-teste" className="bg-[#5a4797] pt-0 pb-2 sm:pb-4 lg:pb-6">
      <div className="mx-auto max-w-[980px] px-4 sm:px-6">
        <div className="min-h-[690px] overflow-visible rounded-[2rem] bg-[#1F1035] p-8 sm:p-10 lg:p-14 lg:h-[690px] lg:overflow-hidden">
          <div className="grid h-full grid-cols-1 items-stretch gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            {/* Left - CTA text, vertically centered in column */}
            <div className="flex min-h-0 flex-col justify-center pl-6 lg:pl-10">
              <p className="text-[20px] font-bold uppercase tracking-widest text-white underline lg:text-[24px]">
                {"E A BOA NOT\u00cdCIA?"}
              </p>
              <p className="mt-4 text-[20px] leading-relaxed text-white/80 lg:text-[24px]">
                {"O nosso teste de"}
                <br />
                {"nivelamento de ingl\u00eas \u00e9"}
                <br />
                {"100% online e gratuito."}
              </p>
              <h2 className="mt-12 font-display text-4xl leading-[1.05] text-[#D6DD85] sm:text-5xl lg:text-6xl">
                {"Teste seu"}
                <br />
                {"ingl\u00eas"}
                <br />
                {"agora"}
                <br />
                {"mesmo!"}
              </h2>
            </div>

            {/* Right - Kommo form via iframe */}
            <div className="flex min-h-0 flex-1 items-center">
              <iframe
                ref={iframeRef}
                title="Formulário de teste de inglês - IZ English"
                className="h-[590px] w-full border-0"
                style={{ background: "transparent" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
