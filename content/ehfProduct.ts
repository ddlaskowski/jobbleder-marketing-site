import type { SEOPage } from "./seoPages"

export const ehfArticleUrl = "/blogg/nye-krav-til-e-fakturering-2027"

export const ehfProduct = {
  status: "Kommer til Jobbleder",
  tagline: "Fra utført arbeid til ferdig faktura.",
  intro: "Jobbleder forbereder støtte for EHF-fakturering, slik at du i fremtiden kan sende elektroniske fakturaer direkte til bedriftskundene dine.",
  overview: "Samle kunder, prosjekter, arbeidstimer, tilbud, kontrakter og fakturaer på ett sted – og gjør bedriften klar for en mer digital arbeidshverdag.",
  availability: "EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder.",
  requirements: {
    title: "Nye krav til elektronisk fakturering fra 2027",
    paragraphs: [
      "Fra 1. januar 2027 innføres nye krav til elektronisk fakturering mellom bokføringspliktige virksomheter i Norge, med overgangsregler og unntak.",
      "For mange håndverkere og små bedrifter betyr dette at en vanlig PDF-faktura ikke lenger vil være tilstrekkelig i alle situasjoner.",
      "EHF er en sentral standard for elektronisk fakturering og gjør det mulig å overføre fakturainformasjon direkte mellom virksomhetenes systemer.",
      "Vil du vite hva de nye reglene betyr for bedriften din?",
    ],
    linkLabel: "Les mer om de nye kravene til e-fakturering fra 2027",
  },
  workflow: {
    title: "Fra utført arbeid til ferdig faktura",
    paragraphs: [
      "For en håndverker begynner faktureringen lenge før fakturaen opprettes.",
      "Kundeopplysninger, tilbud, avtaler, arbeidstimer og utført arbeid danner grunnlaget for det du skal fakturere.",
      "Jobbleder hjelper deg med å samle denne informasjonen gjennom hele arbeidsprosessen.",
      "Du velger dokumentene og arbeidsflyten som passer oppdraget. Du trenger ikke bruke alle stegene.",
    ],
    steps: [
      { title: "01 — Kunde og prosjekt", text: "Organiser kundene dine og opprett prosjekter for arbeidet du skal utføre." },
      { title: "02 — Tilbud og kontrakt", text: "Opprett profesjonelle tilbud og kontrakter som gir deg og kunden en tydelig oversikt over arbeidet." },
      { title: "03 — Arbeidstimer og timelister", text: "Registrer arbeidstimer og opprett timelister basert på utført arbeid." },
      { title: "04 — Faktura", text: "Opprett fakturaer med utgangspunkt i arbeidet, timelistene eller dokumentene du allerede har opprettet." },
      { title: "05 — EHF-fakturering", status: "Under utvikling", text: "Jobbleder forbereder støtte for elektronisk fakturering, slik at EHF kan bli en naturlig del av arbeidsprosessen." },
    ],
  },
  features: {
    title: "Mer enn bare et fakturaprogram",
    intro: "Jobbleder er utviklet for håndverkere som ønsker bedre oversikt over arbeidet sitt, uten å måtte organisere informasjonen i mange separate verktøy.",
    items: [
      { title: "Kunder og prosjekter", text: "Hold kundeopplysninger, prosjekter og tilhørende dokumentasjon samlet." },
      { title: "Registrering av arbeidstimer", text: "Registrer arbeidstimer og få bedre oversikt over utført arbeid." },
      { title: "Timelister", text: "Opprett profesjonelle timelister som kan brukes som dokumentasjon og fakturagrunnlag.", href: "/timeliste-mal" },
      { title: "Tilbud", text: "Lag oversiktlige tilbud til privatkunder og bedriftskunder.", href: "/tilbud-mal" },
      { title: "Kontrakter", text: "Dokumenter avtaler og arbeidsoppgaver før arbeidet starter.", href: "/kontrakt-mal" },
      { title: "Fakturaer", text: "Opprett fakturaer basert på arbeidet du har utført, eller dokumentene du allerede har opprettet.", href: "/fakturaprogram-gratis" },
    ],
  },
  customers: {
    title: "For deg som fakturerer både privatpersoner og bedrifter",
    intro: "Mange håndverkere arbeider med forskjellige typer kunder. Noen oppdrag utføres for privatpersoner, mens andre utføres for entreprenører, eiendomsselskaper eller andre virksomheter.",
    items: [
      { title: "Privatkunder", paragraphs: ["Ved fakturering til privatpersoner kan vanlige PDF-fakturaer fortsatt benyttes når øvrige fakturakrav er oppfylt."] },
      { title: "Bedriftskunder", paragraphs: ["Når de nye kravene til elektronisk fakturering gjelder, må fakturaen sendes i et elektronisk format som oppfyller regelverket.", "Jobbleder forbereder EHF-støtte for å gjøre denne overgangen enklere."] },
      { title: "Entreprenører og underleverandører", paragraphs: ["God dokumentasjon av arbeidstimer, avtaler og utført arbeid er viktig når du fakturerer andre virksomheter.", "Ved å samle informasjonen gjennom hele prosjektet får du et bedre grunnlag for faktureringen."] },
    ],
  },
  audience: {
    title: "Utviklet for håndverkere og små bedrifter",
    intro: "Jobbleder passer for deg som driver egen virksomhet og ønsker en enklere måte å organisere arbeidet på.",
    items: ["Snekkere og tømrere", "Malere", "Gulvleggere", "Murere og flisleggere", "Elektrikere", "Rørleggere", "Entreprenører og underleverandører", "Andre selvstendig næringsdrivende"],
    conclusion: "Enten du driver enkeltpersonforetak eller et lite aksjeselskap, kan Jobbleder hjelpe deg med å holde oversikt over kunder, prosjekter og dokumentasjon.",
  },
  preparation: {
    title: "Gjør bedriften klar allerede i dag",
    paragraphs: [
      "Du trenger ikke vente på EHF-fakturering for å få bedre oversikt over arbeidet ditt.",
      "Med Jobbleder kan du allerede opprette kunder og prosjekter, registrere arbeidstimer og lage profesjonelle dokumenter.",
      "Ved å samle informasjonen på ett sted kan du etablere gode arbeidsrutiner før overgangen til elektronisk fakturering.",
      "EHF-fakturering er under utvikling. Vi vil presentere funksjonaliteten nærmere når den er klar.",
    ],
    ctaLabel: "Opprett en gratis konto",
  },
  faqTitle: "Ofte stilte spørsmål om EHF-fakturering",
  faqs: [
    { q: "Hva er en EHF-faktura?", a: "EHF står for Elektronisk handelsformat. En EHF-faktura inneholder strukturert fakturainformasjon som kan overføres elektronisk til mottakerens system, normalt gjennom Peppol-nettverket." },
    { q: "Er EHF-fakturering tilgjengelig i Jobbleder?", a: "Ikke ennå. Jobbleder forbereder støtte for EHF-fakturering. Funksjonaliteten er under utvikling." },
    { q: "Når blir EHF tilgjengelig i Jobbleder?", a: "Vi vil informere nærmere om tilgjengelighet når funksjonaliteten er klar." },
    { q: "Blir EHF-faktura obligatorisk fra 2027?", a: "Fra 1. januar 2027 innføres nye krav til elektronisk fakturering mellom bokføringspliktige virksomheter, med overgangsregler og unntak. EHF er en sentral standard, men ikke det eneste elektroniske fakturaformatet som kan oppfylle kravene." },
    { q: "Kan jeg fortsatt sende PDF-fakturaer?", a: "Ja. PDF-fakturaer kan fortsatt benyttes i situasjoner der det ikke gjelder krav om strukturert elektronisk fakturering, forutsatt at øvrige fakturakrav er oppfylt." },
    { q: "Kan enkeltpersonforetak sende EHF-fakturaer?", a: "Ja. Enkeltpersonforetak kan benytte fakturaprogrammer og tjenester som støtter EHF." },
    { q: "Kan jeg bruke Jobbleder før EHF blir tilgjengelig?", a: "Ja. Du kan allerede bruke Jobbleder til å organisere kunder og prosjekter, registrere arbeidstimer og opprette timelister, tilbud, kontrakter og fakturaer." },
    { q: "Er Jobbleder et regnskapssystem?", a: "Jobbleder er et digitalt arbeidsverktøy for håndverkere og små bedrifter, med funksjoner for prosjektorganisering, arbeidsregistrering, dokumentasjon og fakturering. Jobbleder er ikke et fullstendig regnskapssystem." },
  ],
  final: {
    title: "Fra utført arbeid til ferdig faktura",
    paragraphs: ["Bruk mindre tid på administrasjon og få bedre oversikt over arbeidet ditt.", "Samle kunder, prosjekter, arbeidstimer og dokumenter i Jobbleder."],
    ctaLabel: "Start gratis med Jobbleder",
  },
}

export const ehfSeoPage: SEOPage = {
  slug: "ehf-faktura",
  title: "EHF-faktura for håndverkere og små bedrifter",
  topic: "faktura",
  description: "Jobbleder forbereder EHF-fakturering for håndverkere og små bedrifter. Samle kunder, prosjekter, timelister og fakturaer på ett sted.",
  h1: "EHF-fakturering for håndverkere og små bedrifter",
  intro: ehfProduct.intro,
  bullets: [],
  faqs: ehfProduct.faqs,
  ctaLabel: ehfProduct.final.ctaLabel,
}
