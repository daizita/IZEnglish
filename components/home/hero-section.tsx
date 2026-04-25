"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site-config"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function HeroSection() {
  const [current, setCurrent] = useState(0)
  const totalSlides = 2

  const goTo = useCallback((index: number) => {
    setCurrent((index + totalSlides) % totalSlides)
  }, [])

  const next = useCallback(() => goTo(current + 1), [current, goTo])
  const prev = useCallback(() => goTo(current - 1), [current, goTo])

  // Auto-play every 7 seconds
  useEffect(() => {
    const timer = setInterval(next, 7000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section
      className="bg-background px-4 pt-8 pb-4 sm:px-6 lg:px-16"
      aria-label="Banner principal IZ English School"
    >
      <div
        className="relative mx-auto w-full max-w-[1226px] overflow-hidden"
        style={{ borderRadius: "40px" }}
      >
        {/* Slides container */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {/* Slide 1 - Morning Class */}
          <div className="relative min-w-full">
            <div className="absolute inset-0">
              <Image
                src="/images/ingles-on-escola-ingles-izenglish.png"
                alt="Profissional trabalhando com café da manhã - IZ English School"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1280px) 100vw, 1226px"
              />
            </div>

            <div className="relative z-10 px-6 pt-[28%] pb-16 sm:px-10 sm:py-12 lg:px-16 lg:py-16">
              <div className="flex min-h-[350px] flex-col gap-8 lg:min-h-[380px] lg:flex-row lg:items-end lg:gap-16">
                <div className="flex-1 lg:pb-4 -mt-4 sm:-mt-6 lg:-mt-8">
                  <p className="font-display text-4xl leading-[1.05] text-white sm:text-3xl lg:text-[56px]">
                    Inglês real, personalizado para sua rotina de trabalho internacional.
                  </p>
                </div>

                <div className="flex-1 lg:max-w-md font-sans text-[25px] lg:ml-56">
                  <p className="leading-relaxed text-white">
                    <span className="font-bold text-[#D6DD85]">{"Morning Class IZ: "}</span>
                    {"comece o dia no"}
                    <br />
                    {"ritmo certo "}
                    <strong>{"pra se comunicar melhor"}</strong>
                    <br />
                    <strong>{"com o mundo em inglês, com"}</strong>
                    <br />
                    {"confiança, e sem travar nas calls."}
                  </p>

                  <p className="mt-5 leading-relaxed text-white/90">
                    <strong>{"Uma aula leve e ao vivo"}</strong>
                    {" pra colocar"}
                    <br />
                    {"o inglês em movimento antes das"}
                    <br />
                    {"reuniões começarem"}
                  </p>

                  <p className="mt-6 font-display text-xl leading-[1.9] text-[#D6DD85] sm:text-2xl lg:text-3xl">
                    <span
                      className="box-decoration-clone rounded bg-[#1f1035] px-3 pt-0 pb-[2px]"
                      style={{ paddingTop: 0, lineHeight: 1.15 }}
                    >
                      {"Comece o dia com inglês"}
                      <br />
                      {"de alta performance"}
                    </span>
                  </p>

                  <div className="mt-8">
                    <WhatsappCtaButton
                      message={DEFAULT_WHATSAPP_MESSAGE}
                      className="inline-flex w-full justify-center min-h-12 items-center rounded-full bg-[#D6DD85] px-5 py-3.5 font-display text-[22px] text-[#1a1035] transition-colors hover:bg-[#c5cc78] touch-manipulation sm:w-auto sm:min-h-0 sm:px-6 sm:py-3 sm:text-[22px] lg:text-[25px]"
                    >
                      {"Quero começar"}
                    </WhatsappCtaButton>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 2 - Oportunidades Internacionais */}
          <div className="relative min-w-full">
            <div className="absolute inset-0">
              <Image
                src="/images/banner-slider-oportunidades-internacionais-escola-ingles-iz-english.png"
                alt="Profissional em ambiente de trabalho internacional - IZ English School"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1280px) 100vw, 1226px"
              />
            </div>

            <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-12 lg:px-16 lg:py-16">
              <div className="flex min-h-[350px] flex-col gap-8 lg:min-h-[380px] lg:flex-row lg:items-center lg:gap-0">
                {/* Spacer left */}
                <div className="hidden flex-1 lg:block" />

                {/* Center headline */}
                <div className="flex-shrink-0 text-center sm:text-left sm:-ml-[16px]">
                  <p className="font-display text-3xl leading-[1.05] text-[#1a1035] sm:text-[55px]">
                    <span className="block">Oportunidades</span>
                    <span className="block">internacionais</span>
                    <span className="block">não esperam.</span>
                    <span className="mt-2 block text-[#5a4797]">{"Seu inglês"}</span>
                    <span className="block text-[#5a4797]">{"também não"}</span>
                    <span className="block text-[#5a4797]">{"pode esperar."}</span>
                  </p>
                </div>

                <div className="flex flex-1 flex-col items-center lg:pl-8">
                  <div className="rounded-3xl bg-[#5a4797] px-4 py-5 sm:px-6 sm:py-8">
                    <p className="text-[20px] leading-relaxed text-white sm:text-[25px]">
                      {"Domine o idioma que conecta você com as "}
                      <strong>{"melhores vagas, projetos globais e novos salários."}</strong>
                    </p>

                    <p className="mt-4 text-[20px] leading-relaxed text-white sm:text-[25px]">
                      {"Aulas práticas, com apoio e correção ao vivo, "}
                      <strong>{"pra você se sentir pronto pra qualquer call, reunião ou entrevista."}</strong>
                    </p>

                    <p className="mt-5 font-display text-[20px] leading-[1.6] sm:text-[25px]">
                      <span className="text-[#D6DD85] underline decoration-[#D6DD85] underline-offset-2">
                        {"Prepare-se para as"}
                        <br />
                        {"vagas que você merece"}
                      </span>
                    </p>
                  </div>
                  <WhatsappCtaButton
                    message={DEFAULT_WHATSAPP_MESSAGE}
                    className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-[#D6DD85] px-5 py-3.5 font-display text-[22px] text-iz-navy transition-colors hover:bg-[#c5cc78] touch-manipulation sm:min-h-0 sm:px-6 sm:py-3 sm:text-[22px] lg:text-[25px]"
                  >
                    {"Quero me preparar"}
                  </WhatsappCtaButton>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation arrows */}
        <button
          onClick={prev}
          className="absolute left-3 bottom-4 z-20 flex min-h-11 min-w-11 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/40 touch-manipulation sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:left-5 sm:min-h-8 sm:min-w-8"
          aria-label="Banner anterior"
        >
          <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </button>
        <button
          onClick={next}
          className="absolute right-3 bottom-4 z-20 flex min-h-11 min-w-11 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/40 touch-manipulation sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:right-5 sm:min-h-8 sm:min-w-8"
          aria-label="Próximo banner"
        >
          <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </button>

        {/* Dot indicators - 2 dots */}
        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {[0, 1].map((i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-2 w-2 rounded-full transition-all touch-manipulation ${
                current === i ? "bg-[#D6DD85] scale-110" : "bg-white/50"
              }`}
              aria-label={`Ir para banner ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

