import { HeroSection } from "@/components/home/hero-section"
import { IntroSection } from "@/components/home/intro-section"
import { StrategySection } from "@/components/home/strategy-section"
import { ClassesSection } from "@/components/home/classes-section"
import { TrialSection } from "@/components/home/trial-section"
import { BeliefSection } from "@/components/home/belief-section"
import { TeachersSection } from "@/components/home/teachers-section"
import { FaqSection } from "@/components/home/faq-section"
import { CtaSection } from "@/components/home/cta-section"
import { JsonLd } from "@/components/seo/json-ld"
import { getCourseSchema, getFaqSchema } from "@/lib/seo"

interface HomePageContentProps {
  includeSchemas?: boolean
}

export function HomePageContent({ includeSchemas = true }: HomePageContentProps) {
  return (
    <>
      {includeSchemas ? <JsonLd schema={[getCourseSchema(), getFaqSchema()]} /> : null}
      <HeroSection />
      <IntroSection />
      <StrategySection />
      <ClassesSection />
      <TrialSection />
      <BeliefSection />
      <TeachersSection />
      <FaqSection />
      <CtaSection />
    </>
  )
}
