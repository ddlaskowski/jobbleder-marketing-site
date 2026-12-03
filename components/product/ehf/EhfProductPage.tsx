import Link from "next/link"
import type { ReactNode } from "react"
import FAQAccordion from "@/components/FAQAccordion"
import { SiteHeader, SiteFooter } from "@/components/site/SiteChrome"
import { APPLICATION_URL, ProductMedia, REGISTRATION_GUIDANCE, SectionContainer } from "@/components/site/Primitives"
import { ehfArticleUrl, ehfProduct as content, ehfSeoPage } from "@/content/ehfProduct"
import homeMedia from "@/content/homeProductMedia.json"
import site from "@/components/site/site.module.css"
import styles from "./ehfProduct.module.css"

function Section({ id, title, children, alternate = false }: { id: string; title: string; children: ReactNode; alternate?: boolean }) {
  return <section id={id} aria-labelledby={`${id}-title`} className={`${site.section} ${alternate ? styles.alternate : ""}`}>
    <SectionContainer><h2 id={`${id}-title`} className={`${site.title} ${styles.sectionTitle}`}>{title}</h2>{children}</SectionContainer>
  </section>
}

function RegistrationCTA({ children }: { children: ReactNode }) {
  return <div className={styles.registrationCTA}><a href={APPLICATION_URL} className={site.button}>{children}</a><p className={`${site.registration} ${styles.guidance}`}>{REGISTRATION_GUIDANCE}</p></div>
}

export default function EhfProductPage() {
  const faqSchema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: content.faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  }
  return <div className={`${site.surface} ${styles.page}`}>
    <a href="#ehf-innhold" className={site.skip}>Hopp til innhold</a>
    <SiteHeader />
    <main id="ehf-innhold" tabIndex={-1}>
      <section className={styles.hero} aria-labelledby="ehf-title"><SectionContainer>
        <nav className={styles.breadcrumb} aria-label="Brødsmuler"><Link href="/">Hjem</Link><span aria-hidden="true">/</span><span aria-current="page">EHF-fakturering</span></nav>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.status}>{content.status}</p>
            <h1 id="ehf-title" className={styles.headline}>{ehfSeoPage.h1}</h1>
            <p className={styles.tagline}>{content.tagline}</p>
            <p className={styles.availability}>{content.availability}</p>
            <p className={site.lead}>{content.intro}</p>
            <p>{content.overview}</p>
            <div className={styles.actions}><a href={APPLICATION_URL} className={site.button}>{content.final.ctaLabel}</a><Link href={ehfArticleUrl} className={site.textLink}>Les om de nye fakturakravene</Link></div>
            <p className={`${site.registration} ${styles.guidance}`}>{REGISTRATION_GUIDANCE}</p>
          </div>
          <div className={styles.heroMedia}>
            <p className={styles.mediaLabel}>Dagens Jobbleder</p>
            <ProductMedia image={{ ...homeMedia.assets.overview, alt: "Dagens oversikt i Jobbleder med kunder, prosjekter og dokumenter" }} mobileImage={{ ...homeMedia.assets.overviewMobile, alt: "Dagens oversikt i Jobbleder med hurtigvalg for registrering og faktura" }} originalSrc="/app-preview.png" caption="Oversikt og hurtigvalg i dagens Jobbleder. EHF-fakturering er under utvikling." sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1199px) 45vw, 520px" priority />
          </div>
        </div>
      </SectionContainer></section>

      <Section id="nye-fakturakrav" title={content.requirements.title} alternate>
        <div className={styles.reading}>{content.requirements.paragraphs.map(text => <p key={text}>{text}</p>)}<Link href={ehfArticleUrl} className={site.textLink}>{content.requirements.linkLabel}</Link></div>
      </Section>

      <Section id="arbeidsflyt" title={content.workflow.title}>
        <div className={styles.reading}>{content.workflow.paragraphs.map(text => <p key={text}>{text}</p>)}</div>
        <ol className={styles.workflow}>{content.workflow.steps.map(step => <li key={step.title} className={step.status ? styles.futureStep : ""}>
          <h3>{step.title}</h3><div>{step.status && <p className={styles.status}>{step.status}</p>}<p>{step.text}</p></div>
        </li>)}</ol>
      </Section>

      <Section id="dagens-funksjoner" title={content.features.title} alternate>
        <p className={`${site.lead} ${styles.reading}`}>{content.features.intro}</p>
        <div className={styles.features}>{content.features.items.map(item => <div key={item.title}><h3>{item.href ? <Link href={item.href}>{item.title}</Link> : item.title}</h3><p>{item.text}</p></div>)}</div>
      </Section>

      <Section id="kundetyper" title={content.customers.title}>
        <p className={`${site.lead} ${styles.reading}`}>{content.customers.intro}</p>
        <div className={styles.customers}>{content.customers.items.map(item => <div key={item.title}><h3>{item.title}</h3><div>{item.paragraphs.map(text => <p key={text}>{text}</p>)}</div></div>)}</div>
      </Section>

      <Section id="for-handverkere" title={content.audience.title} alternate>
        <div className={styles.reading}><p>{content.audience.intro}</p><ul className={styles.audience}>{content.audience.items.map(item => <li key={item}>{item}</li>)}</ul><p>{content.audience.conclusion}</p></div>
      </Section>

      <Section id="kom-i-gang" title={content.preparation.title}>
        <div className={styles.reading}>{content.preparation.paragraphs.map(text => <p key={text}>{text}</p>)}<RegistrationCTA>{content.preparation.ctaLabel}</RegistrationCTA></div>
      </Section>

      <Section id="sporsmal-og-svar" title={content.faqTitle} alternate>
        <div className={styles.faqs}><FAQAccordion items={content.faqs} /></div>
      </Section>

      <section className={`${site.section} ${site.final}`} aria-labelledby="ehf-start-title"><SectionContainer>
        <h2 id="ehf-start-title" className={site.title}>{content.final.title}</h2>
        {content.final.paragraphs.map(text => <p key={text}>{text}</p>)}
        <RegistrationCTA>{content.final.ctaLabel}</RegistrationCTA>
      </SectionContainer></section>
    </main>
    <SiteFooter />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
  </div>
}
