import Image from "next/image"
import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site-config"

export function BeliefSection() {
  return (
    <section aria-labelledby="belief-heading">
      {/* ===== TOP: Purple bg — text left + image right ===== */}
      <div className="rounded-[32px] bg-[#5a4797]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left text */}
          <div className="flex flex-col items-center justify-center px-6 py-20 sm:px-12 lg:py-28 lg:pl-[max(2rem,calc((100vw-1226px)/2+2rem))] lg:pr-12">
            <div className="max-w-xl self-center text-left">
            <h2
              id="belief-heading"
              className="font-display text-[32px] leading-tight text-white lg:text-[45px]"
            >
              {'Acreditamos que'}
              <br />
              {'cada profissional'}
              <br />
              {'tem '}
              <span className="underline decoration-white decoration-2 underline-offset-4">
                {'desafios e'}
              </span>
              <br />
              <span className="underline decoration-white decoration-2 underline-offset-4">
                {'objetivos \u00fanicos.'}
              </span>
            </h2>
            <p className="mt-6 max-w-sm text-[20px] leading-relaxed text-white/80">
              {'Mesmo nas aulas em grupo, nosso foco \u00e9'}
              <br />
              <strong className="font-bold text-white">
                {'oferecer uma jornada '}
                <span className="underline decoration-[#D6DD85] decoration-2 underline-offset-2">
                  {'personalizada'}
                </span>
                {','}
              </strong>
              <br />
              <strong className="font-bold text-white">
                {'respeitando '}
                <span className="underline decoration-[#D6DD85] decoration-2 underline-offset-2">
                  {'seu ritmo'}
                </span>
                {', sua '}
                <span className="underline decoration-[#D6DD85] decoration-2 underline-offset-2">
                  {'\u00e1rea de'}
                </span>
              </strong>
              <br />
              <strong className="font-bold text-white">
                <span className="underline decoration-[#D6DD85] decoration-2 underline-offset-2">
                  {'atua\u00e7\u00e3o'}
                </span>
                {' e '}
                <span className="underline decoration-[#D6DD85] decoration-2 underline-offset-2">
                  {'suas metas'}
                </span>
                {' com o ingl\u00eas.'}
              </strong>
            </p>
            </div>
          </div>

          {/* Right image — extends to right viewport edge, rounded only on inner corners */}
          <div className="relative min-h-[400px] overflow-hidden rounded-bl-3xl rounded-tl-3xl lg:min-h-[520px]">
            <Image
              src="/images/ingles-profissional-escola-inlges-izenglish.jpg"
              alt="Profissional trabalhando com vista para cidade, representando ingles para negocios internacionais"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>

      {/* ===== MIDDLE: White section with elliptical curved edges ===== */}
      <div className="relative z-10 -mt-12 mb-[-48px]">
        <div
          className="bg-white px-6 py-16 text-center sm:px-12 sm:py-20 lg:py-24"
          style={{
            borderRadius: "50% / 48px",
          }}
        >
          <div className="mx-auto max-w-[700px]">
            {/* Mobile */}
            <p className="font-display text-[22px] leading-snug text-[#1a1035] lg:hidden">
              {"Nosso compromisso"}
              <br />
              {"é com "}
              <span className="text-[#5a4797] underline decoration-[#5a4797] decoration-2 underline-offset-4">
                {"o inglês"}
              </span>
              <br />
              {"real, aquele que você"}
              <br />
              {"precisa para "}
              <span className="text-[#5a4797] underline decoration-[#5a4797] decoration-2 underline-offset-4">
                {"liderar"}
              </span>
              <br />
              <span className="text-[#5a4797] underline decoration-[#5a4797] decoration-2 underline-offset-4">
                {"reuniões, apresentar ideias"}
              </span>
              <br />
              <span className="text-[#5a4797] underline decoration-[#5a4797] decoration-2 underline-offset-4">
                {"com clareza e interagir"}
              </span>
              <br />
              {"com times globais."}
            </p>
            {/* Desktop */}
            <p className="hidden font-display text-[26px] leading-snug text-[#1a1035] lg:block lg:text-[45px]">
              {"Nosso compromisso é com "}
              <span className="text-[#5a4797] underline decoration-[#5a4797] decoration-2 underline-offset-4">
                {"o inglês"}
                <br />
                {"real"}
              </span>
              {", aquele que você precisa para "}
              <span className="text-[#5a4797] underline decoration-[#5a4797] decoration-2 underline-offset-4">
                {"liderar reuniões"}
              </span>
              {", "}
              <span className="text-[#5a4797] underline decoration-[#5a4797] decoration-2 underline-offset-4">
                {"apresentar ideias"}
              </span>
              {" "}
              <span className="text-[#5a4797] underline decoration-[#5a4797] decoration-2 underline-offset-4">
                {"com clareza"}
              </span>
              {" e "}
              <span className="text-[#5a4797] underline decoration-[#5a4797] decoration-2 underline-offset-4">
                {"interagir"}
              </span>
              {" com times globais."}
            </p>
            <p className="-mt-2 text-6xl font-bold text-[#5a4797] sm:text-7xl lg:text-8xl" aria-hidden="true">{'*'}</p>
            <p className="-mt-1 text-[20px] leading-relaxed text-[#1a1035] lg:text-[25px]">
              {'Trabalhamos com '}
              <strong>{'metodologia pr\u00e1tica, materiais atualizados'}</strong>
              {' e'}
              <br />
              <strong>{'foco no uso imediato'}</strong>
              {' do idioma no ambiente profissional.'}
            </p>
          </div>
        </div>
      </div>

      {/* ===== BOTTOM: Purple bg — image left + text right ===== */}
      <div className="rounded-[32px] bg-[#5a4797]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left image — extends to left viewport edge, rounded only on inner corners */}
          <div className="relative min-h-[400px] overflow-hidden rounded-br-3xl rounded-tr-3xl lg:min-h-[520px]">
            <Image
              src="/images/passaporte-escola-ingles-profissional-izenglish.jpg"
              alt="Passaporte e acessorios de viagem representando mobilidade internacional"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Right text */}
          <div className="flex flex-col justify-center px-6 py-20 sm:px-12 lg:py-28 lg:pl-12 lg:pr-[max(2rem,calc((100vw-1226px)/2+2rem))]">
            <h3 className="font-display text-[26px] leading-tight text-white lg:text-[45px]">
              {'Nossa miss\u00e3o \u00e9 '}
              <span className="underline decoration-[#D6DD85] decoration-2 underline-offset-4">
                {'elevar'}
                <br />
                {'sua performance'}
                <br />
                {'no ingl\u00eas'}
              </span>
              {' com apoio de'}
              <br />
              {'professores que'}
              <br />
              {'conhecem o mercado,'}
              <br />
              <span className="underline decoration-[#D6DD85] decoration-2 underline-offset-4">
                {'entregam excel\u00eancia'}
              </span>
              <br />
              {'e sabem como'}
              <br />
              <span className="underline decoration-[#D6DD85] decoration-2 underline-offset-4">
                {'simplificar o'}
              </span>
              <br />
              <span className="underline decoration-[#D6DD85] decoration-2 underline-offset-4">
                {'aprendizado'}
              </span>
              {' sem'}
              <br />
              {'perder a profundidade.'}
            </h3>
            <WhatsappCtaButton
              message={DEFAULT_WHATSAPP_MESSAGE}
              className="mt-8 inline-flex min-h-12 self-start items-center justify-center rounded-full bg-[#D6DD85] px-5 py-3.5 font-display text-[18px] text-[#1a1035] transition-colors hover:bg-[#c5cc78] touch-manipulation sm:min-h-0 sm:px-6 sm:py-3 sm:text-[22px] lg:text-[25px]"
            >
              {'Destrave seu ingl\u00eas nas calls'}
            </WhatsappCtaButton>
          </div>
        </div>
      </div>
    </section>
  )
}
