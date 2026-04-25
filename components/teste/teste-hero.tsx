export function TesteHero() {
  return (
    <section className="bg-[#5a4797] py-10 px-8 sm:py-16 sm:px-10 lg:py-24 lg:px-0">
      <div className="mx-auto max-w-[900px] px-0 text-center sm:px-6">
        {/* Main title */}
        <h1 className="font-display text-4xl leading-[1.05] text-white sm:text-5xl lg:text-6xl">
          {"Teste de n\u00edvel de ingl\u00eas online"}
          <br />
          {"gratuito: "}
          <span className="text-[#D6DD85]">{"descubra agora o seu!"}</span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-[700px] text-[20px] leading-relaxed text-white/80">
          {"Voc\u00ea j\u00e1 se pegou pensando "}
          <strong className="text-white">
            {"se o seu ingl\u00eas \u00e9 realmente bom o suficiente pra se comunicar"}
          </strong>
          <br />
          <strong className="text-white">
            {"numa call com o time global?"}
          </strong>
          {" Ou se daria conta de liderar um projeto em ingl\u00eas, participar de"}
          <br />
          {"uma entrevista gringa ou at\u00e9 mesmo mandar bem no Slack ou Teams com o pessoal de fora?"}
        </p>

        {/* Mobile */}
        <p className="mx-auto mt-8 max-w-[700px] text-[17px] leading-[1.4] text-white underline decoration-white/60 underline-offset-4 font-bold lg:hidden">
          {"TALVEZ VOC\u00ca AT\u00c9 J\u00c1 TENHA"}
          <br />
          {"ESTUDADO ANTES\u2026 MAS SER\u00c1"}
          <br />
          {"QUE LEMBRA MESMO DAS ESTRUTURAS,"}
          <br />
          {"DO VOCABUL\u00c1RIO, OU DE COMO"}
          <br />
          {"SE VIRAR BEM NUMA CONVERSA?"}
        </p>
        {/* Desktop */}
        <p className="mx-auto mt-8 hidden max-w-[700px] text-[24px] leading-[1.4] text-white underline decoration-white/60 underline-offset-4 font-bold lg:block">
          {"TALVEZ VOC\u00ca AT\u00c9 J\u00c1 TENHA ESTUDADO ANTES\u2026 MAS SER\u00c1"}
          <br />
          {"QUE LEMBRA MESMO DAS ESTRUTURAS, DO VOCABUL\u00c1RIO,"}
          <br />
          {"OU DE COMO SE VIRAR BEM NUMA CONVERSA?"}
        </p>
      </div>
    </section>
  )
}
