export function TesteHow() {
  const topics = [
    "Gram\u00e1tica (verbos, tempos verbais, estrutura das frases)",
    "Vocabul\u00e1rio (variado e adequado a cada n\u00edvel)",
    "Compreens\u00e3o de leitura e de \u00e1udio",
    "Interpreta\u00e7\u00e3o de texto",
  ]

  return (
    <section className="bg-[#5a4797] pt-2 pb-2 sm:pt-4 sm:pb-4 lg:pt-6 lg:pb-6">
      <div className="mx-auto max-w-[980px] px-7 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left - alinhado rente à borda do retângulo acima */}
          <div className="pl-5 lg:pl-16">
            <h2 className="font-display text-4xl leading-[1.05] text-[#D6DD85] sm:text-5xl lg:text-6xl">
              {"Como funciona"}
              <br />
              {"nosso teste de"}
              <br />
              {"ingl\u00eas online?"}
            </h2>
            <p className="mt-6 text-[20px] leading-relaxed text-white/80">
              {"Nosso teste \u00e9 dividido em "}
              <span className="font-bold text-[#D6DD85]">{"n\u00edveis crescentes "}</span>
              <br />
              <span className="font-bold text-[#D6DD85]">{"de dificuldade. "}</span>
              {"Voc\u00ea come\u00e7a com quest\u00f5es "}
              <br />
              {"b\u00e1sicas e, \u00e0 medida que acerta, ele se "}
              <br />
              {"adapta automaticamente."}
            </p>
            <p className="mt-6 text-[16px] font-bold uppercase underline leading-relaxed text-white lg:text-[20px]">
              {"Isso garante uma medi\u00e7\u00e3o real do "}
              <br />
              {"seu n\u00edvel de ingl\u00eas e evita que voc\u00ea "}
              <br />
              {"perca tempo respondendo coisas "}
              <br />
              {"f\u00e1ceis "}
              <span className="font-normal">{"(ou dif\u00edceis demais)."}</span>
            </p>
          </div>

          {/* Right - Topics card */}
          <div>
            <div className="rounded-2xl bg-[#D6DD85] px-6 py-4 leading-[0.75] sm:px-8 sm:py-5">
              <p className="text-[20px] font-bold uppercase tracking-widest text-[#1f1035] underline">
                {"TEMAS ABORDADOS:"}
              </p>
              <ul className="mt-4 space-y-2 text-[20px] text-[#1f1035]">
                {topics.map((topic, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1">{"\u2022"}</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 font-display text-[22px] leading-[1.2] lg:text-[40px]">
              <span className="text-[#D6DD85]">{"E o melhor: "}</span>
              <span className="text-white">{"voc\u00ea j\u00e1 sai do teste com uma no\u00e7\u00e3o clara do que precisa melhorar."}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
