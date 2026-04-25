import Image from "next/image"
import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site-config"

export function AboutHero() {
  return (
    <section className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-4 px-6 sm:px-8 lg:grid-cols-2 lg:gap-6">
        {/* Left - Title + Text */}
        <div className="flex flex-col justify-center items-start text-left lg:ml-20">
          <h1 className="font-display text-[32px] leading-[1.1] text-[#5A4797] lg:text-[50px]">
            {"Escola de Inglês para Profissionais | Conheça a IZ English"}
          </h1>

          <p className="mt-4 font-display text-[32px] leading-[1.1] text-[#5A4797] lg:text-[50px]">
            {"Quem idealizou"}
            <br />
            {"o ensino mais"}
            <br />
            {"humanizado e"}
            <br />
            {"simplificado?"}
          </p>

          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[#1F1035] lg:mx-0 lg:mt-8 lg:text-[20px]">
            {"A IZ English nasceu da visão da Teacher "}
            <br />
            {"Dani Contessa, que ensina inglês há mais de"}
            <br />
            {"15 anos e percebeu, ao longo da sua"}
            <br />
            {"trajetória, que o problema de quem precisa"}
            <br />
            {"do inglês não está na gramática."}
          </p>

          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-[#1F1035] lg:text-[20px]">
            {"Está no medo de errar, no nervosismo"}
            <br />
            {"ao falar com estrangeiros, e na falta"}
            <br />
            {"de confiança para se comunicar com clareza"}
            <br />
            {"no ambiente de trabalho."}
          </p>

          <WhatsappCtaButton
            message={DEFAULT_WHATSAPP_MESSAGE}
            className="mt-8 inline-flex min-h-12 self-center items-center justify-center rounded-full bg-[#D6DD85] px-5 py-3.5 font-display text-[18px] text-[#1F1035] transition-colors hover:bg-[#c5cc78] touch-manipulation sm:min-h-0 sm:px-6 sm:py-3 sm:text-[22px] lg:self-start lg:text-[25px]"
          >
            {"Agende sua aula experimental"}
          </WhatsappCtaButton>
        </div>

        {/* Right - Photo + Purple overlay */}
        <div className="flex flex-col items-center lg:items-stretch lg:-ml-6 lg:flex-row lg:gap-0 lg:min-w-[520px]">
          {/* Photo - z-10 para ficar à frente do retângulo roxo */}
          <div className="relative z-10 aspect-[3/4] w-[75%] max-w-[260px] flex-shrink-0 overflow-hidden rounded-3xl lg:w-full lg:max-w-[220px]">
            <Image
              src="/images/sobre-teacher-dani-contessa-escola-ingles-iz-english-img.jpg"
              alt="Professora Dani Contessa - Fundadora da IZ English School - Aula de inglês personalizada"
              fill
              className="object-cover object-top scale-90 lg:scale-100 lg:object-center"
              sizes="(max-width: 1024px) 100vw, 220px"
              priority
            />
          </div>

          {/* Purple text block */}
          <div className="relative z-0 flex flex-col justify-between rounded-[32px] bg-[#5a4797] px-6 pt-14 pb-8 -mt-10 w-full lg:w-auto lg:-mt-0 lg:pt-8 lg:-ml-[60px] lg:pl-[80px] lg:pr-8 lg:self-stretch lg:max-w-[380px]">
            <div className="lg:hidden">
              <p className="font-display text-xl leading-[1.15] text-white">
                {"Ao ver que as escolas tradicionais"}
                <br />
                {"de ingl\u00eas continuavam ensinando"}
                <br />
                {"do mesmo jeito engessado,"}
              </p>
              <p className="mt-3 font-display text-xl leading-[1.15]">
                <span className="text-[#D6DD85]">
                  {"Dani decidiu fazer diferente."}
                  <br />
                </span>
                <span className="text-white">{"E fez!"}</span>
              </p>
              <p className="mt-4 font-sans text-[16px] font-medium uppercase tracking-[0.2em] text-white">
                {"Por isso, hoje"}
                <br />
                {"somos IZ English."}
              </p>
            </div>

            {/* DESKTOP: quebras de linha originais */}
            <div className="hidden lg:flex lg:flex-col lg:justify-between lg:h-full">
              <div>
                <p className="font-display text-xl leading-[1.15] text-white sm:text-2xl lg:text-3xl">
                  {"Ao ver que as"}
                  <br />
                  {"escolas"}
                  <br />
                  {"tradicionais de"}
                  <br />
                  {"ingl\u00eas"}
                  <br />
                  {"continuavam"}
                  <br />
                  {"ensinando do"}
                  <br />
                  {"mesmo jeito"}
                  <br />
                  {"engessado,"}
                </p>
                <p className="mt-3 font-display text-xl leading-[1.15] sm:text-2xl lg:text-3xl">
                  <span className="text-[#D6DD85]">
                    {"Dani decidiu"}
                    <br />
                    {"fazer diferente."}
                    <br />
                  </span>
                  <span className="text-white">{"E fez!"}</span>
                </p>
              </div>
              <p className="-mt-4 font-sans text-[22px] font-medium uppercase tracking-[0.2em] text-white">
                {"Por isso, hoje"}
                <br />
                {"somos IZ English."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
