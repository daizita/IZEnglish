import Image from "next/image"

export function BlogHero() {
  return (
    <section className="bg-white pt-8 pb-0 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left - Title + Intro + Author */}
          <div className="ml-5 flex flex-col pt-[14px] lg:ml-[102px]">
            <h1 className="font-display text-[36px] leading-[1.1] text-[#5A4797] lg:text-[50px]">
              {"Blog de Inglês para Profissionais | IZ English School"}
            </h1>

            <p className="mt-6 pr-4 text-[16px] leading-relaxed text-[#1F1035] lg:pr-0 lg:text-[22px]">
              {"Descubra "}
              <strong>
                {"conteúdos práticos e"}
                <br />
                {"inspiradores para aprender inglês"}
              </strong>
              <br />
              {"de forma leve e eficiente."}
            </p>

            <p className="mt-4 pr-4 text-[16px] leading-relaxed text-[#1F1035] lg:pr-0 lg:text-[22px]">
              {"No Blog IZ English você encontra "}
              <strong>
                {"dicas de"}
                <br />
                {"vocabulário, conversação e inglês para"}
                <br />
                {"negócios,"}
              </strong>
              {" além de materiais gratuitos e"}
              <br />
              {"orientações sobre estudos para o exterior."}
            </p>

            {/* Author Spotlight - rounded purple box with overlapping circle image */}
            <div className="relative mt-10">
              <div className="relative flex w-fit items-center justify-center gap-1.5 overflow-hidden rounded-full bg-[#5A4797] px-3 py-1">
                {/* Circular profile image */}
                <div className="relative -ml-2 h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#5A4797] bg-white">
                  <Image
                    src="/images/blog-teacher-dani-contessa-escola-ingles-iz-english.jpg"
                    alt="Professora Dani Contessa - Artigos de inglês para negócios - IZ English School"
                    fill
                    className="object-cover"
                    priority
                    sizes="56px"
                  />
                </div>
                <div>
                  <p className="font-sans text-[12px] font-bold uppercase tracking-wider text-[#D6DD85]">
                    {"ARTIGOS POR"}
                  </p>
                  <p className="font-sans-bold text-[16px] font-bold text-white">
                    {"Dani Contessa"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Mission card (color #1F1035) */}
          <div className="flex flex-col justify-center lg:pt-4">
            <div className="mx-auto w-full max-w-[312px] rounded-2xl bg-[#1F1035] px-8 pt-8 pb-6 lg:mx-0 lg:max-w-[400px] lg:px-10 lg:pt-10 lg:pb-8">
              <p className="font-display text-[22px] leading-relaxed text-white lg:text-[30px]">
                Nossa missão é ajudar
                <br />
                você a destravar o
                <br />
                inglês, ganhar confiança
                <br />
                ao falar e alcançar seus
                <br />
                objetivos profissionais.
              </p>
              <p className="mt-4 font-display text-[22px] leading-relaxed text-[#D6DD85] lg:text-[30px]">
                Aproveite os artigos
                <br />
                mais recentes e comece
                <br />
                hoje a transformar sua
                <br />
                forma de aprender!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
