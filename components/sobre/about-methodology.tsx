import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site-config"

const bulletPoints = [
  "Aulas práticas e personalizadas, baseadas em situações reais do seu trabalho",
  "Vocabulário técnico adaptado à sua área (TI, marketing, produto, gestão, etc)",
  "Atendimento individual ou grupos reduzidos, com horários flexíveis",
  "Feedbacks claros e acompanhamento de progresso para você saber exatamente onde está evoluindo",
]

export function AboutMethodology() {
  return (
    <section className="relative -mt-52 rounded-[60px] bg-[#1f1035] pt-40 pb-16 sm:-mt-68 sm:rounded-[80px] sm:pt-48 sm:pb-20 lg:-mt-84 lg:pt-56 lg:pb-24">
      <div className="mx-auto max-w-[1100px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left - Large serif title */}
            <div className="flex flex-col justify-center items-center text-center lg:items-start lg:text-left">
              <h2 className="font-display text-[28px] leading-[1.05] text-[#D6DD85] lg:text-[50px]">
                {"Metodologia"}
                <br />
                {"pr\u00f3pria"}
                <br />
                {"pensada para"}
                <br />
                {"profissionais"}
                <br />
                {"ocupados."}
                <br />
                {"e exigentes."}
              </h2>

              <p className="mt-8 max-w-sm text-[15px] font-bold uppercase leading-relaxed tracking-wider text-white underline lg:text-[20px]">
                {"ESSA \u00C9 UMA ESCOLA DE"}
                <br />
                {"INGL\u00CAS PENSADA PARA QUEM"}
                <br />
                {"PRECISA "}
                <span className="text-[#D6DD85]">
                  {"USAR O INGL\u00CAS"}
                  <br />
                  {"TODOS OS DIAS NO TRABALHO"}
                </span>
                <br />
                {"E N\u00C3O PARA PASSAR EM PROVA."}
              </p>
            </div>

            {/* Right - Description + bullet points */}
            <div className="flex flex-col justify-center items-center text-center lg:items-start lg:text-left">
              <p className="font-display text-[18px] font-bold leading-relaxed text-white lg:text-[25px]">
                {"A IZ English foi criada para atender à rotina de quem tem pouco tempo e muita responsabilidade."}
              </p>

              <p className="mt-4 font-display text-[18px] leading-relaxed text-white lg:text-[25px]">
                {"Nosso método une "}
                <span className="font-display text-[25px] text-[#D6DD85]">{"personalização"}</span>
                {", "}
                <span className="font-display text-[25px] text-[#D6DD85]">{"foco prático"}</span>
                {" e "}
                <span className="font-display text-[25px] text-[#D6DD85]">{"acompanhamento"}</span>
                {" real de resultados."}
              </p>

              <ul className="mt-8 space-y-4 w-full">
                {bulletPoints.map((item, i) => (
                  <li key={i}>
                    <p className="font-sans text-[15px] font-bold uppercase tracking-wider text-[#D6DD85] underline lg:text-[20px]">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        {/* CTA centered */}
        <div className="mt-16 text-center">
          <WhatsappCtaButton
            message={DEFAULT_WHATSAPP_MESSAGE}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#5a4797] px-5 py-3.5 font-display text-[18px] text-white transition-colors hover:bg-[#4a3a80] touch-manipulation sm:min-h-0 sm:px-6 sm:py-3 sm:text-[22px] lg:text-[25px]"
          >
            {"Comece a evoluir seu ingl\u00eas profissional"}
          </WhatsappCtaButton>
        </div>
      </div>
    </section>
  )
}
