"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { WhatsappCtaButton } from "@/components/common/whatsapp-cta-button"
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/site-config"

const faqs = [
  {
    question: "Como s\u00e3o as aulas de ingl\u00eas da IZ English?",
    paragraphs: [
      "Nossas aulas s\u00e3o voltadas para a comunica\u00e7\u00e3o real no ambiente profissional. Desde o primeiro encontro, voc\u00ea pratica situa\u00e7\u00f5es do seu dia a dia, como reuni\u00f5es, apresenta\u00e7\u00f5es, conversas com gestores e trocas r\u00e1pidas no Slack ou Zoom.",
      "Para iniciantes, fazemos uma transi\u00e7\u00e3o suave entre portugu\u00eas e ingl\u00eas; para n\u00edveis mais avan\u00e7ados, usamos 100% ingl\u00eas para desenvolver flu\u00eancia funcional.",
    ],
    cta: "Quer sentir na pr\u00e1tica? Agende uma aula experimental e veja como o ingl\u00eas flui quando \u00e9 conectado ao seu trabalho.",
  },
  {
    question: "As aulas s\u00e3o personalizadas de acordo com o aluno?",
    paragraphs: [
      "Sim! Todas as aulas individuais s\u00e3o adaptadas aos seus objetivos profissionais.",
      "Podemos focar em ingl\u00eas para reuni\u00f5es, entrevistas, lideran\u00e7a de equipe, atendimento a clientes estrangeiros, escrita profissional ou conversa\u00e7\u00e3o para calls com times globais.",
      "At\u00e9 mesmo nas aulas em grupo, existe acompanhamento individual para garantir evolu\u00e7\u00e3o real.",
    ],
    cta: "Precisa de um plano de ingl\u00eas voltado 100% para seu trabalho? Fale com a gente.",
  },
  {
    question: "Qual \u00e9 o m\u00e9todo usado nas aulas?",
    paragraphs: [
      "Usamos uma abordagem comunicativa, pr\u00e1tica e contextualizada, focada no uso imediato do ingl\u00eas no ambiente profissional.",
      "Nada de frases rob\u00f3ticas: voc\u00ea aprende a falar como realmente se comunica no trabalho.",
      "Nosso diferencial \u00e9 unir t\u00e9cnica + empatia para respeitar seu ritmo e sua rotina corrida.",
    ],
    cta: "Evolua de forma natural e estrat\u00e9gica. Clique aqui para come\u00e7ar sua jornada.",
  },
  {
    question: "Que material \u00e9 usado nas aulas?",
    paragraphs: [
      "Trabalhamos com o material Oxford English File, vers\u00e3o brit\u00e2nica, que oferece situa\u00e7\u00f5es reais, variedade de sotaques e conte\u00fados modernos.",
      "Al\u00e9m disso, voc\u00ea ganha acesso \u00e0 plataforma online Flexge para treinar vocabul\u00e1rio e estruturas.",
    ],
    cta: "Quer conhecer o material antes de come\u00e7ar? Entre em contato e agende sua aula experimental gratuita.",
  },
  {
    question: "Quais s\u00e3o os valores das aulas de ingl\u00eas?",
    paragraphs: [
      "O investimento varia conforme a modalidade (individual ou grupo) e frequ\u00eancia semanal.",
      "Criamos planos acess\u00edveis e focados em quem precisa evoluir r\u00e1pido para o mercado de trabalho. O investimento inicial para aulas de conversa\u00e7\u00e3o, por exemplo, come\u00e7a em R$175/m\u00eas.",
    ],
    cta: "Pe\u00e7a uma proposta personalizada e receba o plano ideal para os seus objetivos profissionais.",
  },
  {
    question: "H\u00e1 aulas de ingl\u00eas online e presenciais?",
    paragraphs: [
      "Atuamos com aulas 100% online, com a mesma qualidade das presenciais, s\u00f3 que com muito mais flexibilidade.",
      "Voc\u00ea estuda de onde estiver, encaixa na agenda e evolui com acompanhamento pr\u00f3ximo do professor.",
    ],
    cta: "Quer come\u00e7ar hoje sem sair de casa? Agende sua aula teste.",
  },
  {
    question: "Voc\u00eas oferecem aulas de ingl\u00eas para empresas?",
    paragraphs: [
      "Sim! Oferecemos programas corporativos personalizados, voltados para ingl\u00eas para neg\u00f3cios, atendimento internacional, apresenta\u00e7\u00f5es e comunica\u00e7\u00e3o estrat\u00e9gica.",
      "Desenvolvemos desde equipes de atendimento at\u00e9 squads de tecnologia.",
    ],
    cta: "Quer elevar o n\u00edvel de ingl\u00eas do seu time? Pe\u00e7a um diagn\u00f3stico corporativo.",
  },
  {
    question: "Quanto tempo leva para aprender ingl\u00eas?",
    paragraphs: [
      "Depende do seu n\u00edvel atual, objetivos e frequ\u00eancia.",
      "Muitos alunos que trabalham com tecnologia, marketing ou lideran\u00e7a j\u00e1 percebem evolu\u00e7\u00e3o nas primeiras semanas por aplicarem o ingl\u00eas imediatamente nas suas rotinas.",
      "A const\u00e2ncia + orienta\u00e7\u00e3o correta gera resultados r\u00e1pidos.",
    ],
    cta: "Quer receber uma estimativa real? Fa\u00e7a nosso teste de n\u00edvel gratuito.",
  },
  {
    question: "Voc\u00eas t\u00eam aulas de ingl\u00eas para iniciantes do zero?",
    paragraphs: [
      "Sim! Nossos professores s\u00e3o experientes em ajudar quem est\u00e1 come\u00e7ando do zero, principalmente adultos que precisam do ingl\u00eas para trabalhar, mas n\u00e3o sabem por onde come\u00e7ar.",
      "A jornada \u00e9 leve, did\u00e1tica e segura.",
    ],
    cta: "Comece com uma aula introdut\u00f3ria e veja como \u00e9 poss\u00edvel evoluir mesmo partindo do zero.",
  },
  {
    question: "Posso estudar ingl\u00eas para entrevistas ou demandas espec\u00edficas?",
    paragraphs: [
      "Com certeza! Preparamos alunos para entrevistas internacionais, apresenta\u00e7\u00f5es, viagens corporativas, onboarding em empresas globais e muito mais.",
      "Se o seu objetivo \u00e9 espec\u00edfico, criamos um plano totalmente focado nele dentro da modalidade de aulas individuais.",
    ],
    cta: "Vai entrar em um processo para empresa gringa? Fale com a gente e se prepare com confian\u00e7a.",
  },
  {
    question: "As aulas em grupo s\u00e3o eficazes para quem trabalha com ingl\u00eas?",
    paragraphs: [
      "Sim! Nossos grupos s\u00e3o pequenos, pensados para garantir pr\u00e1tica real de conversa\u00e7\u00e3o e trocas significativas com outros profissionais.",
      "Mesmo em grupo, voc\u00ea recebe orienta\u00e7\u00e3o personalizada para evoluir no ingl\u00eas corporativo.",
    ],
    cta: "Quer testar um grupo? Participe de uma aula experimental.",
  },
  {
    question: "Voc\u00eas emitem certificado de conclus\u00e3o?",
    paragraphs: [
      "Sim! Emitimos certificado ao final de m\u00f3dulos ou do curso completo.",
      "\u00c9 excelente para incluir no curr\u00edculo, comprovar horas de estudo e fortalecer sua trajet\u00f3ria profissional.",
    ],
    cta: "Quer conquistar o seu? Comece agora.",
  },
  {
    question: "Como posso come\u00e7ar a estudar ingl\u00eas na IZ English?",
    paragraphs: [
      "\u00c9 simples: basta preencher o formul\u00e1rio ou chamar no WhatsApp.",
      "Entendemos seu objetivo, avaliamos seu n\u00edvel e montamos o plano ideal para a sua rotina de trabalho.",
    ],
    cta: "Comece hoje mesmo e d\u00ea o primeiro passo rumo ao ingl\u00eas que abre portas no mercado.",
  },
]

export function FaqSection() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.paragraphs.join(" ") + " " + faq.cta,
      },
    })),
  }

  return (
    <section
      className="bg-background pt-6 pb-6 sm:pt-8 sm:pb-8 lg:pt-10 lg:pb-10"
      aria-labelledby="faq-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto max-w-[900px] px-4 sm:px-6">
        {/* Dark rounded card */}
        <div className="rounded-[32px] bg-[#1f1035] px-8 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          {/* Label */}
          <p className="mb-8 font-sans-bold text-[20px] uppercase tracking-widest text-[#D6DD85] lg:mb-10">
            {'PERGUNTAS FREQUENTES'}
          </p>

          <Accordion type="single" collapsible defaultValue="faq-0" className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border-b-2 border-[#D6DD85]"
              >
                <AccordionTrigger className="py-6 text-left font-display text-[24px] text-white hover:text-white/80 hover:no-underline [&[data-state=open]]:text-white [&>svg]:text-[#D6DD85]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-white">
                  <div className="space-y-3">
                    {faq.paragraphs.map((p, j) => (
                      <p key={j}>{p}</p>
                    ))}
                    <p className="mt-4">
                      <WhatsappCtaButton
                        message={DEFAULT_WHATSAPP_MESSAGE}
                        className="inline border-0 bg-transparent p-0 text-left font-inherit text-[#D6DD85] underline decoration-[#D6DD85] underline-offset-2 transition-colors hover:text-[#D6DD85]"
                      >
                        {faq.cta}
                      </WhatsappCtaButton>
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
