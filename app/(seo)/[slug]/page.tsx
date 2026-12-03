import type { Metadata, ResolvingMetadata } from "next"
import { socialMetadata } from "@/lib/socialMetadata"
import { siteUrl } from "@/lib/siteUrl"
import { notFound } from "next/navigation"
import Container from "@/components/Container"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { seoPages } from "@/content/seoPages"
import RelatedSeoPages from "@/components/RelatedSeoPages"
import FAQAccordion from "@/components/FAQAccordion"
import DownloadResources from "@/components/DownloadResources"
import ClusterNavigation from "@/components/ClusterNavigation"
import Breadcrumbs from "@/components/Breadcrumbs"
import InvoiceProductPage from "@/components/product/invoice/InvoiceProductPage"
import InvoiceExamplePage from "@/components/product/invoice/InvoiceExamplePage"
import InvoiceGuidePage from "@/components/product/invoice/InvoiceGuidePage"
import InvoiceRequirementsPage from "@/components/product/invoice/InvoiceRequirementsPage"
import TimelistProductPage from "@/components/product/timelist/TimelistProductPage"
import OfferProductPage from "@/components/product/offer/OfferProductPage"
import ContractProductPage from "@/components/product/contract/ContractProductPage"
import SpecializedTimelistPage from "@/components/product/timelist/SpecializedTimelistPage"
import { isSpecializedTimelist } from "@/content/specializedTimelists"
import InvoiceFigure from "@/components/editorial/InvoiceFigure"
import OfferFigure from "@/components/editorial/OfferFigure"
import OfferExamplePage from "@/components/product/offer/OfferExamplePage"
import OfferGuidePage from "@/components/product/offer/OfferGuidePage"
import ContractEditorialMedia from "@/components/product/contract/ContractEditorialMedia"
import ContractGuidePage from "@/components/product/contract/ContractGuidePage"
import EhfProductPage from "@/components/product/ehf/EhfProductPage"

function buildFaqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  }
}

type Params = { slug: string }

// ważne: tu Next w Twojej wersji traktuje params jako Promise
type Props = {
  params: Promise<Params>
}

function getPage(slug: string) {
  return seoPages.find((p) => p.slug === slug)
}

export function generateStaticParams(): Params[] {
  return seoPages.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { slug } = await params
  const page = getPage(slug)
  if (!page) return {}

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: siteUrl(`/${page.slug}`),
    },
    ...(page.topic === "kontrakt" ? {
      openGraph: { title: page.title, description: page.description, url: siteUrl(`/${page.slug}`), siteName: "Jobbleder", locale: "no_NO", type: "website" },
      twitter: { card: "summary_large_image" as const, title: page.title, description: page.description },
    } : await socialMetadata(page.title, page.description, `/${page.slug}`, parent, { fileBasedOpenGraph: true })),
  }
}

export default async function SEOPage({ params }: Props) {
  const { slug } = await params
  const page = getPage(slug)
  if (!page) return notFound()
  if (slug === "ehf-faktura") return <EhfProductPage />
  if (slug === "fakturaprogram-gratis") return <InvoiceProductPage />
  if (slug === "faktura-eksempel") return <InvoiceExamplePage />
  if (slug === "lage-faktura") return <InvoiceGuidePage />
  if (slug === "faktura-krav") return <InvoiceRequirementsPage />
  if (slug === "timeliste-mal") return <TimelistProductPage />
  if (slug === "tilbud-mal") return <OfferProductPage />
  if (slug === "tilbud-eksempel") return <OfferExamplePage />
  if (slug === "lage-tilbud" || slug === "hvordan-folge-opp-tilbud") return <OfferGuidePage slug={slug} />
  if (slug === "kontrakt-mal") return <ContractProductPage />
  if (slug === "kontrakt-eksempel" || slug === "kontrakt-handverker" || slug === "hva-skal-en-kontrakt-inneholde") return <ContractGuidePage slug={slug} />
  if (isSpecializedTimelist(slug)) return <SpecializedTimelistPage slug={slug} />
    const faqJsonLd = page.faqs?.length ? buildFaqJsonLd(page.faqs) : null;

  return (
    <>
      <Navbar/>  
      <Breadcrumbs slug={page.slug} />
      <main id="legacy-innhold" tabIndex={-1} className="py-16">
        {faqJsonLd && (
          <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
          )}
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-foreground">{page.h1}</h1>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">{page.intro}</p>

            <ul className="mt-8 space-y-2">
              {page.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="mt-1">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <a
                href="https://app.jobbleder.no"
                className="inline-flex rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
              >
                {page.ctaLabel ?? "Start gratis"}
              </a>
            </div>

            {page.downloadResources && (
              <DownloadResources
                title={page.downloadResources.title}
                description={page.downloadResources.description}
                items={page.downloadResources.items}
              />
            )}

            <ClusterNavigation currentSlug={page.slug}/>

            {page.sections && page.sections.length > 0 && (
              <section className="pb-8">
                <Container>
                  <div className="max-w-3xl space-y-12">
                    {page.sections.map((section) => (
                      <div key={section.heading}>
                        <h2 className="text-2xl font-bold text-foreground">
                          {section.heading}
                        </h2>

                        <div className="mt-4 space-y-4">
                          {section.paragraphs.map((paragraph, index) => (
                            <p key={index} className="text-gray-600 dark:text-gray-300 leading-8">
                              {paragraph}
                            </p>
                          ))}
                        </div>
                        {section.invoiceExample && <InvoiceFigure />}
                        {section.offerExample && <OfferFigure variant={section.offerExample} />}
                        <ContractEditorialMedia slug={page.slug} heading={section.heading} />
                        {section.checklists?.map(list => (
                          <div key={list.heading} className="mt-8">
                            <h3 className="text-xl font-semibold text-foreground">{list.heading}</h3>
                            <ul className="mt-4 list-disc space-y-3 pl-6 text-gray-600 dark:text-gray-300 leading-8">
                              {list.items.map(item => <li key={item}>{item}</li>)}
                            </ul>
                          </div>
                        ))}
                        {section.links && <ul className="mt-6 space-y-2">{section.links.map(link => (
                          <li key={link.href}><a href={link.href} className="inline-flex min-h-11 items-center py-2 text-blue-700 dark:text-blue-300 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">{link.label}</a></li>
                        ))}</ul>}
                      </div>
                    ))}
                  </div>
                </Container>
              </section>
            )}
            <div className="mt-14  mb-16">
              <h2 className="text-2xl font-bold">Ofte stilte spørsmål</h2>
              <FAQAccordion items={page.faqs} />
            </div>
          </div>

          <RelatedSeoPages currentSlug={page.slug} />
        </Container>
      </main>
      <Footer/>
    </>
  )
}
