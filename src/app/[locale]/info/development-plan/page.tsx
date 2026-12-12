import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import BreadcrumbNav from '@/components/BreadcrumbNav'
import DisclaimerFooter from '@/components/DisclaimerFooter'
import Soi112PlanPage from '@/components/Soi112PlanPage'
import { PLAN_LANGS, PLAN_PATH_HHL, SOI112_PLAN, planLang } from '@/content/soi112-plan'

const SITE = 'https://www.hua-hin-land.com'
const HERO = '/photo2.jpg'

type Props = { params: { locale: string } }

function urlFor(locale: string): string {
  return locale === 'en' ? `${SITE}${PLAN_PATH_HHL}` : `${SITE}/${locale}${PLAN_PATH_HHL}`
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = planLang(params.locale)
  const c = SOI112_PLAN[lang]
  const languages: Record<string, string> = { 'x-default': urlFor('en') }
  for (const l of PLAN_LANGS) languages[l] = urlFor(l)
  return {
    metadataBase: new URL(SITE),
    title: c.metaTitle,
    description: c.metaDescription,
    // Locales without their own text (sv, da, th) show English: canonical = English URL.
    alternates: { canonical: urlFor(lang), languages },
    openGraph: {
      title: c.metaTitle,
      description: c.metaDescription,
      url: urlFor(lang),
      type: 'article',
      images: [{ url: `${SITE}${HERO}`, alt: c.h1 }],
    },
    twitter: { card: 'summary_large_image', title: c.metaTitle, description: c.metaDescription, images: [`${SITE}${HERO}`] },
  }
}

export default function DevelopmentPlanPage({ params }: Props) {
  setRequestLocale(params.locale)
  const lang = planLang(params.locale)
  return (
    <main className="min-h-screen bg-[#FAF7F0]">
      <BreadcrumbNav />
      <Soi112PlanPage
        content={SOI112_PLAN[lang]}
        variant="full"
        pageUrl={urlFor(lang)}
        locale={lang}
        heroImage={HERO}
      />
      <DisclaimerFooter />
    </main>
  )
}
