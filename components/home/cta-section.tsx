import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site-config"

export function CtaSection() {
  return (
    <section className="bg-background px-4 pt-6 pb-16 sm:px-6 sm:pt-8 sm:pb-20 lg:pt-10 lg:pb-24" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-[900px]">
        {/* Purple rounded card */}
        <div className="flex flex-col items-center rounded-[32px] bg-[#5a4797] px-8 py-16 text-center sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          {/* Mobile */}
          <h2
            id="cta-heading"
            className="max-w-2xl font-display text-2xl leading-tight text-white lg:hidden"
          >
            {"Comece hoje mesmo"}
            <br />
            {"e d\u00ea o primeiro passo"}
            <br />
            {"rumo ao ingl\u00eas"}
            <br />
            <span className="text-[#D6DD85] underline decoration-[#D6DD85] underline-offset-4">
              {"que abre portas"}
            </span>
            <br />
            {"no mercado."}
          </h2>
          {/* Desktop */}
          <h2
            id="cta-heading-desktop"
            className="hidden max-w-2xl font-display leading-tight text-white sm:text-4xl lg:block lg:text-5xl"
          >
            {"Comece hoje mesmo e "}
            <span className="text-[#D6DD85] underline decoration-[#D6DD85] underline-offset-4">
              {"d\u00ea o"}
            </span>
            <br />
            <span className="text-[#D6DD85] underline decoration-[#D6DD85] underline-offset-4">
              {"primeiro passo rumo ao ingl\u00eas"}
            </span>
            <br />
            <span className="text-[#D6DD85] underline decoration-[#D6DD85] underline-offset-4">
              {"que abre portas"}
            </span>
            {" no mercado."}
          </h2>

          <WhatsappCtaButton
            message={DEFAULT_WHATSAPP_MESSAGE}
            className="mt-10 inline-flex min-h-12 items-center justify-center rounded-full bg-[#D6DD85] px-5 py-3.5 font-display text-[18px] text-[#1a1035] transition-colors hover:bg-[#c5cc78] touch-manipulation sm:min-h-0 sm:px-6 sm:py-3 sm:text-[22px] lg:text-[25px]"
          >
            {'Destrave seu ingl\u00eas'}
          </WhatsappCtaButton>
        </div>
      </div>
    </section>
  )
}
