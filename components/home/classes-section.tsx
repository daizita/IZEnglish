import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site-config"

export function ClassesSection() {
  return (
    <section className="bg-background pt-2 pb-16 sm:pt-4 sm:pb-20 lg:pt-6 lg:pb-24" aria-labelledby="classes-heading">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">

          {/* Left column: heading + body text */}
          <div className="px-5 text-center lg:px-0 lg:text-left lg:w-[35%] lg:shrink-0">
            <h2
              id="classes-heading"
              className="font-display text-4xl leading-[1.1] lg:text-[45px]"
              style={{ color: "#1a1035" }}
            >
              {'Como'}
              <br />
              {'funcionam'}
              <br />
              <span style={{ color: "#5a4797" }}>{'nossas'}</span>
              <br />
              <span style={{ color: "#5a4797" }}>{'aulas?'}</span>
            </h2>

            <div className="mt-8 space-y-4 text-[20px] leading-relaxed" style={{ color: "#1a1035" }}>
              <p>
                {'Aulas gravadas s\u00e3o incapazes'}
                <br />
                {'de ensinar na pr\u00e1tica, com apoio,'}
                <br />
                {'cuidado e interesse em cada'}
                <br />
                {'um dos alunos.'}
              </p>
              <p>
                <strong className="font-bold">
                  {'Por esse motivo, '}
                </strong>
                <strong className="font-bold underline underline-offset-2" style={{ color: "#5a4797" }}>
                  {'todas as nossas'}
                  <br />
                  {'aulas s\u00e3o ao vivo'}
                </strong>
                <strong className="font-bold">
                  {', para que nossos'}
                  <br />
                  {'alunos tirem d\u00favidas em tempo real'}
                  <br />
                  {'e treinem o speaking o m\u00e1ximo que'}
                  <br />
                  {'puderem, '}
                </strong>
                <span className="font-bold text-[#5a4797]">
                  {'tudo isso acompanhando'}
                  <br />
                  {'e respeitando o seu ritmo!'}
                </span>
              </p>
            </div>
          </div>

          {/* Right column: 3 cascading/overlapping cards */}
          <div className="relative flex-1">
            <div className="flex flex-col">

              {/* Card 1: Aulas em grupos - dark navy */}
              <div
                className="relative z-20 rounded-[20px] px-5 py-4"
                style={{ backgroundColor: "#1a1035" }}
              >
                <h3 className="font-display text-[18px] text-white">
                  {'Aulas em '}
                  <span className="text-[#D6DD85] underline decoration-[#D6DD85] underline-offset-2">{'grupos'}</span>
                </h3>
                <ul className="mt-2 space-y-0.5">
                  <li className="flex gap-2 text-[18px] leading-relaxed text-white/90">
                    <span className="shrink-0" aria-hidden="true">{'\u00b7'}</span>
                    {'At\u00e9 4 profissionais no mesmo n\u00edvel de flu\u00eancia;'}
                  </li>
                  <li className="flex gap-2 text-[18px] leading-relaxed text-white/90">
                    <span className="shrink-0" aria-hidden="true">{'\u00b7'}</span>
                    {'Conversas orientadas por situa\u00e7\u00f5es reais;'}
                  </li>
                  <li className="flex gap-2 text-[18px] leading-relaxed text-white/90">
                    <span className="shrink-0" aria-hidden="true">{'\u00b7'}</span>
                    {'Materiais de excel\u00eancia com a curadoria de professores profissionais;'}
                  </li>
                  <li className="flex gap-2 text-[18px] leading-relaxed text-white/90">
                    <span className="shrink-0" aria-hidden="true">{'\u00b7'}</span>
                    {'Caderno online individual para acompanhar seu progresso.'}
                  </li>
                </ul>
              </div>

              {/* Card 2: Aulas individuais - purple */}
              <div
                className="relative z-20 -mt-3 mx-auto w-full max-w-[calc(100%-2rem)] self-center rounded-[20px] px-5 py-4"
                style={{ backgroundColor: "#5a4797" }}
              >
                <h3 className="font-display text-[18px] text-white">
                  {'Aulas '}
                  <span className="text-[#D6DD85] underline decoration-[#D6DD85] underline-offset-2">{'individuais'}</span>
                </h3>
                <ul className="mt-2 space-y-0.5">
                  <li className="flex gap-2 text-[18px] leading-relaxed text-white/90">
                    <span className="shrink-0" aria-hidden="true">{'\u00b7'}</span>
                    <span>
                      {'Sess\u00f5es personalizadas com '}
                      <strong className="font-bold text-white">{'foco nos seus desafios profissionais'}</strong>
                      {';'}
                    </span>
                  </li>
                  <li className="flex gap-2 text-[18px] leading-relaxed text-white/90">
                    <span className="shrink-0" aria-hidden="true">{'\u00b7'}</span>
                    <span>
                      {'Vocabul\u00e1rio '}
                      <strong className="font-bold text-white">{'alinhado ao seu setor'}</strong>
                      {';'}
                    </span>
                  </li>
                  <li className="flex gap-2 text-[18px] leading-relaxed text-white/90">
                    <span className="shrink-0" aria-hidden="true">{'\u00b7'}</span>
                    <span>
                      {'Acompanhamento estrat\u00e9gico para '}
                      <strong className="font-bold text-white">{'evolu\u00e7\u00e3o r\u00e1pida em flu\u00eancia'}</strong>
                      {';'}
                    </span>
                  </li>
                  <li className="flex gap-2 text-[18px] leading-relaxed text-white/90">
                    <span className="shrink-0" aria-hidden="true">{'\u00b7'}</span>
                    <span>
                      {'Acesso a uma plataforma com '}
                      <strong className="font-bold text-white">{'livros e atividades para pr\u00e1tica.'}</strong>
                    </span>
                  </li>
                </ul>
              </div>

              {/* Card 3: Aulas de conversacao - darker purple for contrast */}
              <div
                className="relative z-30 -mt-3 mx-auto rounded-[20px] px-5 py-4"
                style={{ backgroundColor: "#1a1035" }}
              >
                <h3 className="font-display text-[18px] text-white">
                  {'Aulas de '}
                  <span className="text-[#D6DD85] underline decoration-[#D6DD85] underline-offset-2">{'conversa\u00e7\u00e3o'}</span>
                </h3>
                <ul className="mt-2 space-y-0.5">
                  <li className="flex gap-2 text-[18px] leading-relaxed text-white/90">
                    <span className="shrink-0" aria-hidden="true">{'\u00b7'}</span>
                    <span>
                      {'Pr\u00e1tica intensiva com '}
                      <strong className="font-bold text-white">{'foco em flu\u00eancia'}</strong>
                      {' em v\u00e1rios contextos;'}
                    </span>
                  </li>
                  <li className="flex gap-2 text-[18px] leading-relaxed text-white/90">
                    <span className="shrink-0" aria-hidden="true">{'\u00b7'}</span>
                    <span>
                      <strong className="font-bold text-white">{'Temas atualizados e relevantes'}</strong>
                      {' para o mercado'}
                      <br />
                      {'(trabalho remoto, inova\u00e7\u00e3o, lideran\u00e7a, growth, tech);'}
                    </span>
                  </li>
                  <li className="flex gap-2 text-[18px] leading-relaxed text-white/90">
                    <span className="shrink-0" aria-hidden="true">{'\u00b7'}</span>
                    <span>
                      {'Plataforma com '}
                      <strong className="font-bold text-white">{'exerc\u00edcios complementares'}</strong>
                      <br />
                      {'e vocabul\u00e1rio de alta performance.'}
                    </span>
                  </li>
                </ul>
              </div>

            </div>
          </div>

        </div>

        {/* CTA button */}
        <div className="mt-12 text-center lg:mt-16">
          <WhatsappCtaButton
            message={DEFAULT_WHATSAPP_MESSAGE}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#D6DD85] px-5 py-3.5 font-display text-[18px] text-iz-navy transition-colors hover:bg-[#c5cc78] touch-manipulation sm:min-h-0 sm:px-6 sm:py-3 sm:text-[22px] lg:text-[25px]"
          >
            {'Encontre a aula certa para sua carreira'}
          </WhatsappCtaButton>
        </div>
      </div>
    </section>
  )
}
