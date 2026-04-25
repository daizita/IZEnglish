"use client"

import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { WHATSAPP_TESTE_MESSAGE } from "@/lib/site-config"

export function TesteExpect() {
  return (
    <section className="bg-[#5a4797] pt-2 sm:pt-4 lg:pt-6 pb-0">
      <div className="mx-auto max-w-[980px] px-4 sm:px-6">
        <div className="relative z-10 overflow-hidden rounded-[2rem] bg-[#1f1035] px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="flex flex-col items-center text-center">
            <h2 className="font-display text-3xl leading-[1.1] text-white sm:text-4xl lg:text-5xl">
              {"O que esperar do"}
              <br />
              {"teste de nivelamento?"}
            </h2>
            <ul className="mt-6 space-y-2 rounded-lg border-2 border-dashed border-[#D6DD85] px-4 py-4 text-[18px] text-white">
              <li>
                <span className="text-[#D6DD85]">{"* "}</span>
                {"Avaliação de vocabulário, estrutura e compreensão leitora e auditiva;"}
              </li>
              <li>
                <span className="text-[#D6DD85]">{"* "}</span>
                {"Totalmente online e gratuito;"}
              </li>
              <li>
                <span className="text-[#D6DD85]">{"* "}</span>
                {"Alinhado aos exames internacionais e o CEFR. (Quadro Europeu de Referência para Línguas)"}
              </li>
            </ul>
            <div className="mt-8">
              <p className="font-display text-[25px] text-[#D6DD85]">
                {"Sem pegadinhas, sem cadastro complicado."}
              </p>
              <p className="mt-4 font-display text-[25px] text-white">
                {"Você preenche seu nome e WhatsApp, "}
                <br />
                {"faz o teste e já descobre seu nível. "}
                <br />
                <span className="text-[#D6DD85]">{"Pronto."}</span>
              </p>
            </div>
            <WhatsappCtaButton
              message={WHATSAPP_TESTE_MESSAGE}
              className="mt-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#D6DD85] px-6 py-3.5 font-display text-lg text-[#1a1035] transition-colors hover:bg-[#c5cc78] touch-manipulation md:text-xl"
            >
              {"Quero fazer o teste"}
            </WhatsappCtaButton>
          </div>
        </div>
      </div>
    </section>
  )
}
