import Image from "next/image"
import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site-config"

export function StrategySection() {
  return (
    <section className="bg-background pt-6 pb-2 sm:pt-8 sm:pb-4 lg:pt-10 lg:pb-6" aria-labelledby="strategy-heading">
      <div className="mx-auto max-w-[1226px] px-4 sm:px-6 lg:px-8">

        {/* Desktop layout: purple rect as base, image square overlaps left side */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Purple rectangle - full width of container, height driven by content */}
            <div
              className="ml-auto flex w-[78%] items-stretch rounded-[32px]"
              style={{ backgroundColor: "#5a4797" }}
            >
              {/* Invisible spacer matching image width so text doesn't go under the image */}
              <div className="w-[42%] shrink-0" />

              {/* Right text content */}
              <div className="flex flex-col justify-between px-12 py-14">
                <div>
                  <p className="text-[25px] leading-relaxed text-white">
                    {'Aulas com '}
                    <strong className="font-bold text-[#D6DD85]">{'metodologia clara,'}</strong>
                    <br />
                    <strong className="font-bold text-[#D6DD85]">{'ambiente seguro e pr\u00e1tica real'}</strong>
                    <br />
                    {'para o seu dia a dia no trabalho.'}
                  </p>

                  <div className="my-6 flex gap-3">
                    <div className="w-0.5 shrink-0 bg-[#D6DD85]" />
                    <p className="text-[25px] leading-relaxed text-white">
                      {'Mais de '}
                      <strong className="font-bold">{'500 profissionais'}</strong>
                      {' que'}
                      <br />
                      {'precisam do ingl\u00eas no ambiente de'}
                      <br />
                      {'trabalho j\u00e1 transformaram sua'}
                      <br />
                      {'comunica\u00e7\u00e3o com nosso m\u00e9todo:'}
                      <br />
                      <strong className="font-bold">{'participando de reuni\u00f5es,'}</strong>
                      <br />
                      <strong className="font-bold">{'trocando e-mails e apresentando'}</strong>
                      <br />
                      <strong className="font-bold">{'ideias com muito mais seguran\u00e7a.'}</strong>
                    </p>
                  </div>
                </div>

                <WhatsappCtaButton
                  message={DEFAULT_WHATSAPP_MESSAGE}
                  className="inline-flex min-h-12 self-start items-center justify-center rounded-full bg-[#D6DD85] px-5 py-3.5 font-display text-[18px] text-iz-navy transition-colors hover:bg-[#c5cc78] touch-manipulation sm:min-h-0 sm:whitespace-nowrap sm:px-6 sm:py-3 sm:text-[22px] lg:text-[25px]"
                >
                  {'Destrave sua comunica\u00e7\u00e3o no trabalho'}
                </WhatsappCtaButton>
              </div>
            </div>

            {/* Image square - absolutely positioned, overlaps on top-left */}
            <div className="absolute left-0 top-0 h-full w-[45%] overflow-hidden rounded-[32px]">
              <Image
                src="/images/site-izenglish-escola-ingles.png"
                alt="Mesa de estudo com livros e quadros - ambiente criativo IZ English"
                fill
                className="object-cover"
                sizes="45vw"
              />
              {/* Text overlay centered in the middle of the image */}
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <h2
                  id="strategy-heading"
                  className="font-display text-4xl leading-[1.1] text-white lg:text-5xl"
                >
                  {'Somos'}
                  <br />
                  {'estrat\u00e9gia,'}
                  <br />
                  {'escuta ativa e'}
                  <br />
                  {'foco na sua'}
                  <br />
                  {'performance.'}
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile layout: stacked */}
        <div className="lg:hidden">
          {/* Image with text overlay */}
          <div className="relative overflow-hidden rounded-[32px]">
            <div className="relative aspect-square">
              <Image
                src="/images/site-izenglish-escola-ingles.png"
                alt="Mesa de estudo com livros e quadros - ambiente criativo IZ English"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <h2
                  aria-hidden="true"
                  className="font-display text-4xl leading-[1.1] text-white sm:text-5xl"
                >
                  {'Somos'}
                  <br />
                  {'estrat\u00e9gia,'}
                  <br />
                  {'escuta ativa e'}
                  <br />
                  {'foco na sua'}
                  <br />
                  {'performance.'}
                </h2>
              </div>
            </div>
          </div>

          {/* Purple content card */}
          <div className="mt-4 rounded-[32px] px-12 py-14" style={{ backgroundColor: "#5a4797" }}>
            <p className="text-[19px] leading-relaxed text-white">
              {'Aulas com '}
              <strong className="font-bold text-[#D6DD85]">{'metodologia clara,'}</strong>
              <br />
              <strong className="font-bold text-[#D6DD85]">{'ambiente seguro e pr\u00e1tica real'}</strong>
              <br />
              {'para o seu dia a dia no trabalho.'}
            </p>

            <div className="my-6 flex gap-3">
              <div className="w-0.5 shrink-0 bg-[#D6DD85]" />
              <p className="text-[19px] leading-relaxed text-white">
                {'Mais de '}
                <strong className="font-bold">{'500 profissionais'}</strong>
                {' que'}
                <br />
                {'precisam do ingl\u00eas no ambiente de'}
                <br />
                {'trabalho j\u00e1 transformaram sua'}
                <br />
                {'comunica\u00e7\u00e3o com nosso m\u00e9todo:'}
                <br />
                <strong className="font-bold">{'participando de reuni\u00f5es,'}</strong>
                <br />
                <strong className="font-bold">{'trocando e-mails e apresentando'}</strong>
                <br />
                <strong className="font-bold">{'ideias com muito mais seguran\u00e7a.'}</strong>
              </p>
            </div>

            <WhatsappCtaButton
              message={DEFAULT_WHATSAPP_MESSAGE}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#D6DD85] px-5 py-3.5 font-display text-[18px] text-iz-navy transition-colors hover:bg-[#c5cc78] touch-manipulation sm:min-h-0 sm:whitespace-nowrap sm:px-6 sm:py-3 sm:text-[22px] lg:text-[25px]"
            >
              {'Destrave sua comunica\u00e7\u00e3o no trabalho'}
            </WhatsappCtaButton>
          </div>
        </div>

      </div>
    </section>
  )
}

