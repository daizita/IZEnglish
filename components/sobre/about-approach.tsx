import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site-config"

export function AboutApproach() {
  return (
    <section className="relative z-10 pb-32 sm:pb-40 lg:pb-48">
      <div className="absolute inset-0 bottom-1/3 bg-background" />
      <div className="relative mx-auto max-w-[1100px] px-4 sm:px-6">
        {/* Large purple rounded container */}
        <div className="rounded-[3rem] bg-[#5D4E99] px-6 py-16 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
          {/* Top row - White card + large title */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* White info card */}
            <div className="rounded-2xl bg-white px-6 py-8 sm:px-8 sm:py-10">
              <p className="font-sans-extrabold text-[20px] leading-relaxed text-[#1a1035]">
                <strong>{"Na IZ English, você aprende o "}</strong>
                <span className="font-bold text-[#5D4E99]">{"inglês real"}</span>
                <strong className="text-[#1a1035]">{" do dia a dia profissional:"}</strong>
              </p>

              <ul className="mt-5 space-y-0.5 text-[20px] text-[#1a1035]">
                <li className="leading-[0.85]" style={{ lineHeight: 0.85 }}>
                  {"• Para liderar reuniões com times internacionais;"}
                </li>
                <li className="leading-[0.85]" style={{ lineHeight: 0.85 }}>
                  {"• Apresentar projetos para stakeholders gringos;"}
                </li>
                <li className="leading-[0.85]" style={{ lineHeight: 0.85 }}>
                  {"• Negociar com clientes de fora;"}
                </li>
                <li className="leading-[0.85]" style={{ lineHeight: 0.85 }}>
                  {"• Ou se posicionar com clareza com um gestor de outra nacionalidade."}
                </li>
              </ul>

              <p className="mt-6 font-sans-extrabold text-[20px] font-bold uppercase leading-relaxed text-[#1a1035]">
                {"Aqui, você não decora regras gramaticais, "}
                <span className="text-[#5A4797]">
                  {"você aprende a se comunicar com segurança, fluidez e naturalidade."}
                </span>
              </p>
            </div>

            {/* Large serif title */}
            <div className="flex flex-col justify-center items-center text-center lg:items-start lg:text-left">
              <h2 className="font-display text-2xl leading-[1.05] text-white sm:text-5xl lg:text-6xl">
                {"Para quem"}
                <br />
                {"vive no ritmo"}
                <br />
                {"do mercado"}
                <br />
                {"global, o ingl\u00eas"}
                <br />
                {"n\u00e3o pode ser"}
                <br />
                {"uma barreira."}
              </h2>
            </div>
          </div>

          {/* Bottom - dark strip text */}
          <div className="mt-6 text-center lg:mt-12">
            {/* Mobile */}
            <p className="font-display text-xl leading-[1.25] text-white lg:hidden">
              <span
                className="box-decoration-clone rounded-lg bg-[#2a1a4a] px-4 py-0.5"
                style={{ lineHeight: 1.25 }}
              >
                {"Se voc\u00ea trabalha com"}
                <br />
                {"tecnologia,"}
                <br />
                {"marketing,"}
                <br />
                {"lideran\u00e7a ou inova\u00e7\u00e3o,"}
                <br />
                {"j\u00e1 sabe: o ingl\u00eas deixou"}
                <br />
                {"de ser um"}
                <br />
                {"diferencial e virou"}
                <br />
                {"imprescind\u00edvel."}
              </span>
            </p>
            {/* Desktop */}
            <p className="hidden font-display text-xl leading-[1.25] text-white sm:text-3xl lg:block lg:text-4xl">
              <span
                className="box-decoration-clone rounded-lg bg-[#2a1a4a] px-4 py-0.5"
                style={{ lineHeight: 1.25 }}
              >
                {"Se voc\u00ea trabalha com tecnologia,"}
                <br />
                {"marketing, lideran\u00e7a ou inova\u00e7\u00e3o,"}
                <br />
                {"j\u00e1 sabe: o ingl\u00eas deixou de ser um"}
                <br />
                {"diferencial e virou imprescind\u00edvel."}
              </span>
            </p>

            {/* Lime pill CTA */}
            <div className="mt-6 lg:mt-14">
              <WhatsappCtaButton
                message={DEFAULT_WHATSAPP_MESSAGE}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#D6DD85] px-5 py-3.5 font-display text-[18px] text-[#1a1035] transition-colors hover:bg-[#c5cc78] touch-manipulation sm:min-h-0 sm:px-6 sm:py-3 sm:text-[22px] lg:text-[25px]"
              >
                {"Comece a evoluir seu ingl\u00eas profissional"}
              </WhatsappCtaButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
