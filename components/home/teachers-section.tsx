import Image from "next/image"
import Link from "next/link"

export function TeachersSection() {
  return (
    <section className="bg-background pt-16 pb-6 sm:pt-20 sm:pb-8 lg:pt-24 lg:pb-10" aria-labelledby="teachers-heading">
      <div className="mx-auto max-w-[1226px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-12 text-center lg:mb-16">
          <h2
            id="teachers-heading"
            className="font-display text-[30px] text-[#1a1035] lg:text-[55px]"
          >
            {'Conhe\u00e7a nossos professores:'}
          </h2>
        </div>

        {/* Three columns */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">

          {/* Dani Contessa */}
          <article>
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image
                src="/images/teacher-dani-contessa-escola-ingles-iz-english.jpg"
                alt="Professora Dani Contessa - Aula de inglês para negócios e comunicação corporativa - IZ English School"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col bg-gradient-to-t from-[#1a1035]/80 via-[#1a1035]/40 to-transparent pl-12 pr-5 pb-5 pt-20">
                <p className="-mt-[20px] mb-2 font-sans text-[16px] font-bold uppercase tracking-[0.2em] text-white/70">{'TEACHER'}</p>
                <h3 className="font-display text-[32px] leading-normal text-white lg:text-[45px]">
                  {'Dani'}
                  <br />
                  {'Contessa'}
                </h3>
              </div>
            </div>
            <div className="mx-auto mt-4 max-w-[260px] space-y-3 text-[20px] leading-relaxed text-[#1a1035]">
              <p>
                {'Fundadora, professora e coordenadora da escola, '}
                <strong>{'Dani tem mais de 15 anos ajudando profissionais a destravar o ingl\u00eas no trabalho.'}</strong>
              </p>
              <p>
                <strong>{'Especialista em comunica\u00e7\u00e3o real,'}</strong>
                {' j\u00e1 acompanhou profissionais que precisavam se preparar para reuni\u00f5es, apresenta\u00e7\u00f5es, entrevistas e intera\u00e7\u00f5es com times internacionais.'}
              </p>
              <p>
                {'Com uma '}
                <strong>{'abordagem pr\u00e1tica e acolhedora,'}</strong>
                {' guia cada aluno para ganhar confian\u00e7a e flu\u00eancia no ambiente corporativo.'}
              </p>
            </div>
          </article>

          {/* Gabriel Dias */}
          <article>
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image
                src="/images/teacher-gabriel-dias-escola-ingles-iz-english.jpg"
                alt="Professor Gabriel Dias - Aula de inglês para profissionais e ambiente corporativo - IZ English School"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col bg-gradient-to-t from-[#1a1035]/80 via-[#1a1035]/40 to-transparent pl-12 pr-5 pb-5 pt-20">
                <p className="-mt-[20px] mb-2 font-sans text-[16px] font-bold uppercase tracking-[0.2em] text-white/70">{'TEACHER'}</p>
                <h3 className="font-display text-[32px] leading-normal text-white lg:text-[45px]">
                  {'Gabriel'}
                  <br />
                  {'Dias'}
                </h3>
              </div>
            </div>
            <div className="mx-auto mt-4 max-w-[260px] space-y-3 text-[20px] leading-relaxed text-[#1a1035]">
              <p>
                {'Formado em Letras, Gabriel '}
                <strong>{'ensina ingl\u00eas h\u00e1 mais de 5 anos'}</strong>
                {' com uma abordagem pr\u00e1tica e descontra\u00edda, voltada para quem '}
                <strong>{'precisa se comunicar bem no ambiente corporativo.'}</strong>
              </p>
              <p>
                {'Com experi\u00eancia em cursos e aulas particulares, '}
                <strong>{'ajuda seus alunos a destravarem o ingl\u00eas em situa\u00e7\u00f5es reais:'}</strong>
                {' desde conversar com clientes e colegas estrangeiros at\u00e9 apresentar projetos com clareza.'}
              </p>
              <p>
                {'Seu estilo din\u00e2mico torna o '}
                <strong>{'processo leve, eficiente e alinhado \u00e0s demandas do mercado.'}</strong>
              </p>
            </div>
          </article>

          {/* Natalia Pereira */}
          <article>
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image
                src="/images/teracher-natalia-pereira-escolingles-iz-english.jpg"
                alt="Professora Natália Pereira - Aula de inglês para negócios e fluência corporativa - IZ English School"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col bg-gradient-to-t from-[#1a1035]/80 via-[#1a1035]/40 to-transparent pl-12 pr-5 pb-5 pt-20">
                <p className="-mt-[20px] mb-2 font-sans text-[16px] font-bold uppercase tracking-[0.2em] text-white/70">{'TEACHER'}</p>
                <h3 className="font-display text-[32px] leading-normal text-white lg:text-[45px]">
                  {'Nat\u00e1lia'}
                  <br />
                  {'Pereira'}
                </h3>
              </div>
            </div>
            <div className="mx-auto mt-4 max-w-[260px] space-y-3 text-[20px] leading-relaxed text-[#1a1035]">
              <p>
                {'Licenciada em Letras - Portugu\u00eas e Ingl\u00eas, Nat\u00e1lia tem mais de 5 anos de experi\u00eancia '}
                <strong>{'ensinando adultos que precisam do ingl\u00eas para crescer profissionalmente.'}</strong>
              </p>
              <p>
                {'Com um olhar '}
                <strong>{'cuidadoso e did\u00e1tico,'}</strong>
                {' adapta suas aulas para atender desde profissionais iniciando no idioma at\u00e9 aqueles que precisam '}
                <strong>{'ganhar fluidez para reuni\u00f5es, calls e apresenta\u00e7\u00f5es.'}</strong>
              </p>
              <p>
                {'F\u00e3 de cultura pop, traz refer\u00eancias atuais '}
                <strong>{'para tornar o aprendizado leve, envolvente e conectado'}</strong>
                {' \u00e0 realidade do aluno corporativo.'}
              </p>
            </div>
          </article>

        </div>

        {/* CTA Button */}
        <div className="mt-12 text-center lg:mt-16">
          <Link
            href="/sobre"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#D6DD85] px-5 py-3.5 font-display text-[18px] text-[#1a1035] transition-colors hover:bg-[#c5cc78] touch-manipulation sm:min-h-0 sm:px-6 sm:py-3 sm:text-[22px] lg:text-[25px]"
          >
            {'Aprenda com quem entende o mercado'}
          </Link>
        </div>
      </div>
    </section>
  )
}
