import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site-config"

const professions = [
  {
    title: "DESENVOLVEDORES, TECH LEADS E PMS",
    description: "QUE TRABALHAM COM TIMES GLOBAIS",
  },
  {
    title: "PROFISSIONAIS, ESPECIALISTAS E ESTRAT\u00C9GISTAS",
    description: "DE MARKETING DIGITAL",
  },
  {
    title: "GESTORES E L\u00CDDERES DE EQUIPE",
    description: "QUE PRECISAM CONDUZIR REUNI\u00D5ES E DAR FEEDBACKS EM INGL\u00CAS",
  },
  {
    title: "PROFISSIONAIS DE PRODUTO, UX E ATENDIMENTO",
    description: "AO CLIENTE COM BASE INTERNACIONAL",
  },
  {
    title: "FOUNDERS, FREELANCERS E CONSULTORES",
    description: "QUE ATENDEM CLIENTES DE FORA",
  },
]

export function AboutStudents() {
  return (
    <section className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1100px] px-6 sm:px-8">
        {/* Title */}
        <div className="text-center">
          <h2 className="font-display text-[32px] leading-[1.1] text-[#5a4797] lg:text-[45px]">
            {"Quem aprende"}
            <br />
            {"com a IZ English?"}
          </h2>

          <p className="mx-auto mt-6 max-w-xl font-display text-[22px] leading-relaxed text-[#1f1035] lg:text-[25px]">
            {"Trabalhamos com profissionais que atuam em "}
            <br />
            <span className="text-[#5A4797]">
              {"ambientes multiculturais, com grande exposição"}
              <br />
              {"internacional."}
            </span>
            {" Entre nossos alunos estão:"}
          </p>
        </div>

        {/* Profession cards */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {professions.map((prof, i) => (
            <div
              key={i}
              className="rounded-2xl bg-[#5a4797] px-4 py-5 text-center"
            >
              <p className="font-sans text-[15px] font-bold uppercase leading-tight tracking-wider text-white lg:text-[18px]">
                {prof.title}
              </p>
              <p className="mt-1 font-sans text-[15px] uppercase leading-tight tracking-wider text-white lg:text-[18px]">
                {prof.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats row - blocos centralizados como um único elemento */}
        <div className="mt-16 flex justify-center">
          <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-0">
            {/* Left - Big number (right-aligned) */}
            <div className="text-right self-end lg:self-auto">
              <h3 className="font-display text-[40px] leading-[1.0] text-[#5a4797] lg:text-[60px]">
                {"Já são"}
                <br />
                {"mais de"}
                <br />
                <span>{"500"}</span>
                <br />
                {"alunos"}
                <br />
                {"aprendendo"}
                <br />
                {"de verdade"}
              </h3>
            </div>

            {/* Vertical separator */}
            <div className="mx-8 my-auto hidden h-48 w-[3px] shrink-0 rounded-full bg-[#D6DD85] lg:block" />

            {/* Right - Description paragraphs */}
            <div className="flex max-w-xl flex-col justify-center">
              <p className="text-[17px] leading-relaxed text-[#1f1035] lg:text-[25px]">
                {"Mais de 500 pessoas já passaram pela IZ English "}
              <br />
              {"e descobriram que "}
              <strong>{"aprender inglês pode ser"}</strong>
              <br />
              <strong>{"leve, direto ao ponto e transformador."}</strong>
            </p>

            <p className="mt-4 text-[17px] leading-relaxed text-[#1f1035] lg:text-[25px]">
              {"Você não precisa estar \"fluente\" para se"}
              <br />
              {"comunicar com confiança. "}
              <strong>
                {"Aqui, o foco não é"}
                <br />
                {"dominar o inglês perfeito, e sim desbloquear"}
                <br />
                {"sua comunicação real no ambiente de trabalho,"}
              </strong>
              <br />
              {"com leveza, segurança e resultado visível."}
            </p>

            <p className="mt-4 text-[17px] leading-relaxed text-[#1f1035] lg:text-[25px]">
              <strong>
                {"Se você busca uma escola que entenda sua"}
                <br />
                {"realidade profissional e fale a sua linguagem,"}
              </strong>
              <br />
              <span className="text-[#5A4797]">{"a IZ English pode ser pra você."}</span>
              {" Fale com a gente"}
              <br />
              {"e descubra como evoluir no inglês com propósito."}
            </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <WhatsappCtaButton
            message={DEFAULT_WHATSAPP_MESSAGE}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#D6DD85] px-5 py-3.5 font-display text-[18px] text-[#1f1035] transition-colors hover:bg-[#c5cc78] touch-manipulation sm:min-h-0 sm:px-6 sm:py-3 sm:text-[22px] lg:text-[25px]"
          >
            {"Chamar no Whatsapp"}
          </WhatsappCtaButton>
        </div>
      </div>
    </section>
  )
}
