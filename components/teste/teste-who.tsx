export function TesteWho() {
  const items = [
    "Trabalha com tecnologia, produto, marketing ou dados",
    "Está em posição de gestão ou liderança",
    "Quer aplicar para uma vaga internacional",
    "Vai participar de um processo seletivo em inglês",
    "Precisa usar inglês no dia a dia (mesmo que só em algumas reuniões)",
    "Ou simplesmente quer avaliar sua fluência no idioma...",
  ]

  return (
    <section className="bg-[#5a4797] -mt-12 pt-0 pb-2 sm:pb-4 lg:pb-6">
      <div className="mx-auto max-w-[980px] px-4 sm:px-6">
        <div className="flex flex-col overflow-hidden rounded-b-[2rem] rounded-t-none bg-white pl-8 pr-8 pt-24 pb-12 sm:pl-24 sm:pr-12 sm:pt-24 sm:pb-14 lg:pl-32 lg:pr-16 lg:pt-28 lg:pb-16">
          <div className="-mt-6">
          <h2 className="font-display text-3xl font-bold leading-[0.75] lg:text-[45px]">
            <span className="text-[#1f1035]">{"Para "}</span>
            <span className="text-[#5a4797]">{"quem é "}</span>
            <span className="text-[#1f1035]">{"esse teste?"}</span>
          </h2>

          <p className="mt-8 font-sans-bold text-[17px] leading-[0.75] uppercase underline lg:text-[30px]">
            {"Se você:"}
          </p>

          <ul className="mt-6 list-disc space-y-2 pl-5 text-left font-sans text-[17px] leading-[0.75] text-[#1f1035] lg:text-[25px] [&_li::marker]:text-[6px]">
            {items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <p className="mt-10 font-sans-bold text-[17px] leading-[0.75] uppercase text-[#5a4797] underline lg:text-[30px]">
            {"Esse teste é pra você."}
          </p>
        </div>
      </div>
    </div>
  </section>
  )
}

