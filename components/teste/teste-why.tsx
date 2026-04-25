export function TesteWhy() {
  return (
    <section className="bg-[#5a4797] pt-2 pb-2 sm:pt-4 sm:pb-4 lg:pt-6 lg:pb-6">
      <div className="mx-auto max-w-[980px] px-10 sm:px-8 lg:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left - aligned with dark blue rectangle above */}
          <div className="pl-10 pr-0 lg:pl-24">
            <p className="text-[20px] font-bold uppercase tracking-widest text-[#D6DD85] leading-[0.85]">
              {"POR QUE FAZER UM TESTE"}
              <br />
              {"DE N\u00cdVEL DE INGL\u00caS?"}
            </p>
            <h2 className="mt-6 font-display text-3xl leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              {"Porque voc\u00ea"}
              <br />
              {"precisa de"}
              <br />
              {"clareza."}
            </h2>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-6">
            <p className="text-[20px] leading-relaxed text-white/80">
              {"Muita gente trava justamente por não saber "}
              <br />
              {"onde está. Tem quem ache que está no "}
              <br />
              {"básico, mas já tem base pra avançar. E tem "}
              <br />
              {"quem pense que manda bem… até precisar "}
              <br />
              {"escrever um e-mail mais técnico."}
            </p>
            <p className="text-[20px] font-bold uppercase tracking-widest text-[#D6DD85] leading-[0.85]">
              {"NOSSO TESTE FOI PENSADO PRA"}
              <br />
              {"SER R\u00c1PIDO E PRECISO"}
            </p>
            <p className="text-[20px] leading-relaxed text-white/80">
              {"Você faz em torno de 10 minutos, sem "}
              <br />
              {"enrolação, e já recebe um feedback "}
              <br />
              {"imediato com seu nível de proficiência em "}
              <br />
              {"inglês: básico, intermediário ou avançado"}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
