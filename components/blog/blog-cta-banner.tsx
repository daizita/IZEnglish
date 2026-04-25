import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site-config"

export function BlogCtaBanner() {
  return (
    <section className="mx-auto max-w-[1100px] px-4 sm:px-6">
      {/* Banner width matches hero: from text block left edge (ml-102px) to purple card right edge */}
      <div className="flex flex-col overflow-hidden rounded-3xl lg:ml-[77px] lg:max-w-[852px] lg:flex-row lg:items-stretch lg:overflow-visible lg:rounded-none">
        {/* Green section - base layer (like the photo in About hero) */}
        <div className="flex flex-col justify-center rounded-t-3xl bg-[#D6DD85] p-8 lg:w-[38%] lg:flex-shrink-0 lg:rounded-l-3xl lg:p-10">
          <h2 className="font-display text-[26px] leading-tight sm:text-[24px] lg:text-[26px]">
            <span className="text-[#1F1035]">
              Inglês travado
              <br />
              está{" "}
            </span>
            <span className="text-[#5A4797]">
              limitando
              <br />
              sua carreira
              <br />
              internacional?
            </span>
          </h2>
          <WhatsappCtaButton
            message={DEFAULT_WHATSAPP_MESSAGE}
            className="mt-6 inline-flex min-h-12 w-fit items-center justify-center rounded-2xl bg-[#1F1035] px-5 py-3.5 font-display text-[18px] font-bold text-white transition-colors hover:bg-[#2d2450] touch-manipulation sm:min-h-0 sm:px-6 sm:py-3 sm:text-[18px] lg:text-[20px]"
          >
            Agendar aula!
          </WhatsappCtaButton>
        </div>

        {/* Purple section - overlaps green, rounded corners visible (like purple block in About hero) */}
        <div className="relative z-10 flex flex-col justify-center gap-8 rounded-b-3xl bg-[#5A4797] p-8 lg:-ml-16 lg:w-[70%] lg:flex-row lg:items-center lg:gap-12 lg:rounded-[32px] lg:p-10">
          {/* Left text block */}
          <div className="flex flex-col gap-3">
            <p className="text-[18px] leading-relaxed text-white">
              Chega de perder oportunidades,
              <br />
              reuniões e vagas remotas por
              <br />
              insegurança no idioma.
            </p>
            <p className="text-[18px] font-bold leading-relaxed text-white">
              Participe de uma{" "}
              <span className="text-[#D6DD85]">aula experimental</span>
              <br />
              <span className="text-[#D6DD85]">gratuita da IZ English</span>
              {" "}e descubra
              <br />
              como falar inglês com confiança
              <br />
              no ambiente de negócios.
            </p>
          </div>

          {/* Right text block - uppercase callout */}
          <p className="text-[20px] font-bold uppercase leading-relaxed tracking-wide text-white">
            Mesmo que você tenha
            <br />
            uma rotina corrida ou
            <br />
            se sinta travado,{" "}
            <span className="text-[#D6DD85] underline decoration-2 decoration-[#D6DD85] underline-offset-2">
              nosso
              <br />
              método foi criado para
              <br />
              profissionais como
              <br />
              você: sem tempo a perder
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
