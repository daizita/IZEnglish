import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { WHATSAPP_TESTE_MESSAGE } from "@/lib/site-config"

export function TesteDiscover() {
  return (
    <section className="bg-[#5a4797] pt-2 pb-6 sm:pt-4 sm:pb-8 lg:pt-6 lg:pb-10">
      <div className="mx-auto max-w-[980px] px-4 sm:px-6">
        <div className="overflow-hidden rounded-[2rem] bg-white px-8 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="text-center">
            <h2 className="font-display text-3xl leading-[1.05] sm:text-5xl lg:text-6xl">
              <span className="text-[#1F1035]">{"Descubra seu "}</span>
              <span className="text-[#5A4797]">{"nível de inglês "}</span>
              <span className="text-[#1F1035]">{"agora mesmo"}</span>
            </h2>
            <p className="mx-auto mt-8 max-w-[700px] text-[20px] leading-relaxed text-[#1F1035]">
              {"Não importa se você está começando, se já estudou inglês por anos ou se ficou anos parado, "}
              <span className="font-bold">{"avaliar seu nível de inglês "}</span>
              {"é o primeiro passo pra evoluir de verdade."}
            </p>
            <p className="mx-auto mt-6 max-w-[700px] text-[20px] leading-relaxed text-[#1F1035]">
              {"Você não precisa baixar nada. Não precisa pagar, este é um teste de inglês online grátis para avaliar o seu nível no idioma. "}
              <span className="underline">{"Só precisa de alguns minutinhos e uma conexão com a internet."}</span>
            </p>
            <p className="mx-auto mt-8 max-w-[700px] font-display text-2xl leading-[1.3] sm:text-3xl">
              <span className="text-[#1F1035]">
                {"Faça nosso teste de inglês online gratuito e descubra como está a sua habilidade com o inglês. "}
              </span>
              <span className="text-[#5A4797]">
                {"Assim, você pode traçar o caminho até onde quer chegar."}
              </span>
            </p>
            <WhatsappCtaButton
              message={WHATSAPP_TESTE_MESSAGE}
              className="mx-auto mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#D6DD85] px-5 py-3.5 font-display text-[18px] font-bold text-[#1F1035] transition-colors hover:bg-[#e0e89a] touch-manipulation sm:min-h-0 sm:px-6 sm:py-3 sm:text-[22px] lg:text-[25px]"
            >
              {"Quero receber o acesso."}
            </WhatsappCtaButton>
          </div>
        </div>
      </div>
    </section>
  )
}

