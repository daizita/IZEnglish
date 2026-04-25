import Image from "next/image"
import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site-config"

export function ContactHero() {
  return (
    <section className="bg-[#5a4797] py-10 px-5 sm:py-16 sm:px-8 lg:py-24 lg:px-0">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-stretch lg:gap-14">
          {/* Left - Tall portrait image, stretches to match text+button height */}
          <div className="hidden shrink-0 overflow-hidden rounded-3xl lg:block lg:w-[280px]">
            <Image
              src="/images/img-contato-escola-inlges-iz-english.jpg"
              alt="Profissional estudando inglês no computador - Aula de inglês para negócios - IZ English School"
              width={280}
              height={494}
              className="h-full w-full object-cover"
              priority
            />
          </div>

          {/* Right - Content */}
          <div className="flex flex-1 flex-col">
            {/* Lime uppercase intro */}
            <p className="text-base font-bold uppercase leading-relaxed tracking-wide text-white underline decoration-white underline-offset-2 sm:text-lg">
              {"EST\u00C1 EM BUSCA DE UM INGL\u00CAS QUE REALMENTE"}
              <br />
              {"FUNCIONE PARA O SEU DIA A DIA PROFISSIONAL?"}
            </p>

            {/* Large headline (SEO) + visual lead (same style as former h1) */}
            <h1 className="mt-6 font-display text-[32px] leading-[1.1] text-white lg:text-[45px]">
              {"Fale com a IZ English School | Agende sua Aula Experimental"}
            </h1>

            <p className="mt-6 font-display text-[32px] leading-[1.1] text-white lg:text-[45px]">
              {"Na IZ English, voc\u00ea aprende"}
              <br />
              {"o ingl\u00eas que vai usar em "}
              <span className="text-[#D6DD85]">
                {"reuni\u00f5es,"}
                <br />
                {"apresenta\u00e7\u00f5es, feedbacks, calls"}
                <br />
                {"com clientes gringos, entrevistas"}
              </span>
              <br />
              <span className="text-white underline">{"e no trabalho real."}</span>
            </p>

            {/* Dark highlighted text block */}
            <div className="mt-8">
              <p
                className="font-display text-xl text-white sm:text-2xl lg:text-3xl"
                style={{ lineHeight: "1.6" }}
              >
                <span className="box-decoration-clone rounded-lg bg-[#1f1035] px-4 py-0.5">
                  {"Se voc\u00ea trabalha com tecnologia,"}
                  <br />
                  {"marketing, gest\u00e3o de equipes ou"}
                  <br />
                  {"inova\u00e7\u00e3o, "}
                  <span className="text-[#D6DD85]">{"est\u00e1 no lugar certo."}</span>
                </span>
              </p>
            </div>

            {/* Body text */}
            <p className="mt-6 text-base leading-relaxed text-white/90 sm:text-lg">
              {"Queremos entender "}
              <strong className="font-bold text-white">
                {"como o ingl\u00eas aparece na sua rotina"}
                <br />
                {"e qual \u00e9 o seu objetivo"}
              </strong>
              {" e assim conseguimos indicar a"}
              <br />
              {"melhor solu\u00e7\u00e3o para voc\u00ea evoluir com clareza e confian\u00e7a."}
            </p>

            {/* CTA Button */}
            <div className="mt-8">
              <WhatsappCtaButton
                message={DEFAULT_WHATSAPP_MESSAGE}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#D6DD85] px-5 py-3.5 font-display text-[18px] text-[#1a1035] transition-colors hover:bg-[#c5cc78] touch-manipulation sm:min-h-0 sm:px-6 sm:py-3 sm:text-[22px] lg:text-[25px]"
              >
                {"Fale com a gente!"}
              </WhatsappCtaButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
