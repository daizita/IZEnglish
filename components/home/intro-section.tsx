export function IntroSection() {
  return (
    <section className="bg-background pt-10 pb-4 sm:pt-12 sm:pb-6 lg:pt-14 lg:pb-8" aria-labelledby="intro-heading">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h1
          id="intro-heading"
          className="font-display text-3xl leading-tight sm:text-4xl lg:text-5xl"
          style={{ color: "#5a4797" }}
        >
          {"Aulas de Inglês para Profissionais | IZ English School"}
        </h1>

        <p
          className="mt-2 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl"
          style={{ color: "#5a4797" }}
        >
          {'Ingl\u00eas real, personalizado'}
          <br />
          {'para sua rotina de '}
          <span className="underline decoration-2 underline-offset-4">{'trabalho'}</span>
          <br />
          <span className="underline decoration-2 underline-offset-4">{'internacional.'}</span>
        </p>

        <div className="mx-auto mt-4 max-w-2xl">
          <p className="text-[20px] leading-relaxed" style={{ color: "#1F1035" }}>
            {'Chega de travar na hora de apresentar resultados,'}
            <br />
            {'participar de reuni\u00f5es ou dar feedbacks em ingl\u00eas.'}
          </p>
          <p className="mt-2 text-[20px] font-bold leading-relaxed" style={{ color: "#1F1035" }}>
            {'Na IZ English, voc\u00ea aprende a se comunicar com seguran\u00e7a'}
            <br />
            {'no contexto profissional que realmente importa: '}
            <span className="underline decoration-2 underline-offset-4">{'o seu.'}</span>
          </p>
        </div>
      </div>
    </section>
  )
}

