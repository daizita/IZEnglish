"use client"

import * as React from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "O teste de nivelamento de inglês é realmente gratuito?",
    answer: "Sim! O teste é 100% online e gratuito. Não há custos ocultos.",
  },
  {
    question: "O que o teste avalia exatamente?",
    answer:
      "Avaliamos sua gramática, vocabulário, compreensão de leitura e áudio e estrutura de frases",
  },
  {
    question:
      "Como saber meu nível de inglês para o trabalho ou mercado internacional?",
    answer: (
      <>
        Nosso teste de inglês gratuito avalia habilidades essenciais para o
        ambiente profissional, como compreensão auditiva, leitura, vocabulário e
        estrutura da língua.
        <br />
        <br />
        Com base no CEFR (padrão europeu), você descobre em que ponto está sua
        proficiência e quais são seus próximos passos para se comunicar com mais
        confiança em entrevistas, reuniões, apresentações e outras situações
        reais do mercado global.
      </>
    ),
  },
  {
    question: "Como sei se o teste é confiável?",
    answer:
      "Nosso teste foi desenvolvido com base no CEFR - Common European Framework of Reference for Languages - (Quadro Europeu de Referência para Línguas) que é reconhecido globalmente na avaliação de proficiência em inglês.",
  },
  {
    question:
      "O teste serve para profissionais que já falam inglês no trabalho?",
    answer:
      "Sim! Inclusive muitos profissionais experientes se surpreendem ao fazer o teste e perceber onde podem evoluir. O inglês profissional exige vocabulário e precisão — e nosso teste ajuda a identificar esses gaps.",
  },
  {
    question: "Posso fazer o teste rápido de inglês do celular?",
    answer:
      "Claro! Nosso teste de inglês é 100% responsivo. Você pode fazer pelo celular, tablet ou computador.",
  },
  {
    question: "Vocês oferecem curso de inglês depois do teste?",
    answer:
      "Sim! Nosso conteúdo é focado para profissionais que utilizam ou desejam utilizar o inglês no seu dia a dia. Depois do teste, caso você desejar, pode ainda agendar uma aula experimental com um dos nossos professores.",
  },
  {
    question:
      "Esse teste me ajuda a saber se estou pronto para uma entrevista em inglês?",
    answer:
      "Com certeza. Saber seu nível de inglês ajuda a entender se você está pronto para se comunicar com segurança em situações reais, como entrevistas, reuniões e apresentações e também quais são os seus gaps e onde pode melhorar.",
  },
  {
    question: "O teste segue algum padrão internacional de avaliação?",
    answer:
      "Sim. Nosso teste foi desenvolvido com base no Quadro Europeu Comum de Referência para Línguas (QECR - ou CEFR em inglês) — o mesmo padrão usado em exames como IELTS, TOEFL e Cambridge. Isso significa que ele avalia seu nível de conhecimento no idioma inglês de forma estruturada, considerando sua capacidade de comunicar ideias, entender textos e aplicar a gramática da língua inglesa de maneira prática. Ideal pra quem quer ter uma noção real da sua proficiência no idioma, com base em critérios reconhecidos internacionalmente.",
  },
  {
    question: "Preciso estudar antes de fazer o teste?",
    answer:
      "Não precisa! A ideia é justamente descobrir seu nível atual. Faça o teste com tranquilidade, como se estivesse numa conversa real.",
  },
  {
    question:
      "Por que é importante testar o seu inglês antes de incluir no currículo?",
    answer: (
      <>
        Porque dizer que "fala inglês" já não basta. Cada vez mais, empresas
        (especialmente as internacionais) buscam profissionais que sejam
        realmente capazes de comunicar, interagir sobre tópicos relevantes,
        participar de calls, apresentar ideias e ter uma compreensão auditiva
        sólida.
        <br />
        <br />
        Ao realizar o teste, você descobre com clareza seu nível de proficiência
        e pode avaliar se está adequado para o mercado. O teste avalia
        estrutura da língua, vocabulário e interpretação — tudo de forma online
        e grátis.
        <br />
        <br />
        E mais: quem vira nosso aluno tem acesso a um certificado de inglês, que
        ajudam a turbinar o currículo e acelerar o desenvolvimento da fluência e
        que também pode ser utilizado como horas complementares.
      </>
    ),
  },
]

export function TesteFaq() {
  const getAnswerText = (answer: React.ReactNode): string => {
    if (typeof answer === "string") return answer
    if (React.isValidElement(answer) && answer.props.children) {
      return React.Children.toArray(answer.props.children)
        .filter((c) => typeof c === "string")
        .join(" ")
    }
    return ""
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: typeof faq.answer === "string" ? faq.answer : getAnswerText(faq.answer),
      },
    })),
  }

  return (
    <section
      className="bg-[#5a4797] pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pt-10 lg:pb-24"
      aria-labelledby="faq-teste-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto max-w-[980px] px-4 sm:px-6">
        <div className="overflow-hidden rounded-[2rem] bg-[#1f1035] px-8 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16">
          <p
            id="faq-teste-heading"
            className="mb-8 text-[20px] font-bold uppercase tracking-widest text-[#D6DD85] underline underline-offset-4"
          >
            {"PERGUNTAS FREQUENTES"}
          </p>

          <Accordion
            type="single"
            collapsible
            defaultValue="faq-0"
            className="w-full"
          >
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border-b border-[#D6DD85] last:border-b-0"
              >
                <AccordionTrigger className="py-5 text-left font-display text-[24px] text-white hover:no-underline [&>svg]:text-[#D6DD85] [&>svg]:size-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 pl-0 text-[18px] leading-relaxed text-white/80">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
