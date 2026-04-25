import Image from "next/image"
import Link from "next/link"

export function MissionSection() {
  return (
    <section className="bg-iz-navy py-16 sm:py-20 lg:py-24" aria-labelledby="mission-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top commitment text */}
        <div className="mb-12 max-w-3xl lg:mb-16">
          <p className="text-base leading-relaxed text-white/70 sm:text-lg">
            {'Nosso compromisso e com o ingles real, aquele que voce precisa para liderar reunioes, apresentar ideias com clareza e interagir com times globais.'}
          </p>
          <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
            {'Trabalhamos com metodologia pratica, materiais atualizados e foco no uso imediato do idioma no ambiente profissional.'}
          </p>
        </div>

        {/* Mission card with passport image */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12">
          {/* Passport image */}
          <div className="relative flex-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:rounded-3xl">
              <Image
                src="/images/passport-section.jpg"
                alt="Passaporte e documentos de viagem representando comunicacao internacional"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Mission text */}
          <div className="flex-1">
            <h2
              id="mission-heading"
              className="font-display text-3xl leading-tight text-white sm:text-4xl lg:text-5xl"
            >
              {'Nossa missao e elevar sua performance no ingles com apoio de professores que conhecem o mercado, entregam excelencia e sabem como simplificar o aprendizado sem perder a '}
              <span className="text-iz-lime">{'profundidade.'}</span>
            </h2>

            <Link
              href="/contato"
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-iz-lime px-5 py-3.5 font-display text-[18px] text-iz-navy transition-colors hover:bg-iz-lime/90 touch-manipulation sm:min-h-0 sm:px-6 sm:py-3 sm:text-[22px] lg:text-[25px]"
            >
              {'Destrave seu ingles nas calls'}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
