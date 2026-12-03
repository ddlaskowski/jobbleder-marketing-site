# GROWTH.EHF.05A — Existing content audit and update plan

3 December 2026 (Europe/Berlin). Repository: `C:/Users/ddlas/Code/jobbleder-site`. Branch: `main`; audited HEAD: `eac072da44c64a0f954f5e8edd77aefc2542477c`.

**GROWTH.EHF.05A — CONTENT AUDIT COMPLETE — AWAITING OWNER DECISIONS**

## 1. Executive summary

Read-only source/editorial audit of **47 public sitemap pages**, including **12 priority pages** (7 P0 + 5 P1) and **2 separately protected pages**. Every named route exists at its specified URL; none is missing or renamed. The 47-page count was recalculated from current collections and the sitemap generator: 5 fixed pages + 18 SEO landing pages + 19 articles + 5 categories. No route is counted twice; instruction fragments are one page.

**14 proposed change records:** 10 PRE-LAUNCH, 1 OWNER DECISION (optional metadata), and 3 POST-LAUNCH. **1 HIGH-risk change**, the optional metadata record; no URL/H1/redirect/primary conversion change is recommended. **4 owner decision packages** are listed in section 14; every individual record remains independently approvable. Protected pages have no proposed modifications.

Most existing PDF, manual-delivery, Free and unlimited-invoice statements describe current functionality accurately. They are not made false by a future EHF release. The urgent editorial issue is clarity about invoice format selection and what the current product does. Preserve Free benefits, present Premium as current PDF branding options, and make no future EHF entitlement promises.

The historical invoicing data supports focusing review on the visible free-product article; it does not prove keyword cannibalization or justify changing established URLs. The two timesheet acquisition assets should remain unchanged.

Only this report is created. No implementation batch has run. R01/R02/R03 publication is owner-confirmed context; this audit inspects the checkout and does not claim a fresh production-deployment or application test.

## 2. Current public content inventory

### Method and source authority

Read the previous Phase 02 (including 02A/02A.1), 03/03A and 04 reports before evaluating copy. Their historical publication holds describe those earlier review stages; the latest owner-confirmed releases supersede that historical release status, not the legal verification limitations.

Current route authority: `app/sitemap.ts`, `content/seoPages.ts`, `content/blogPosts.ts`, `app/(seo)/[slug]/page.tsx`, `app/blogg/[slug]/page.tsx`, and category renderer. All collections were loaded read-only using TypeScript transpilation in memory; no fixture, cache or source file was created. Slugs and exact metadata were inspected against renderer selection, not inferred from old documentation.

Public content includes server-rendered FAQ answers even when collapsed. The shared root layout emits Organization and WebSite JSON-LD. Dedicated SEO renderers emit FAQPage from their visible FAQ data; articles emit Article. Blog FAQ headings do not automatically produce FAQPage. Canonicals use `https://www.jobbleder.no`; root title template adds ` | Jobbleder` to child titles. Existing robots allows public routes and disallows API/private paths. Sitemap inclusion is not proof of Google indexing.

### Fixed pages (5)

| URL | Content authority | Assessment |
| --- | --- | --- |
| / | app/page.tsx → components/home/Homepage.tsx + EhfAnnouncement.tsx; metadata app/layout.tsx | Current multi-product acquisition; accepted EHF notice and two links retained. Only deferred 013. |
| /instruksjoner | app/instruksjoner/page.tsx → components/instructions/InstructionsHub.tsx; content/instructionContent.ts + instructionGuides.ts | Task help; 003 pre-launch, 012 deferred. Instruction overrides take precedence over original item descriptions/steps. |
| /blogg | app/blogg/page.tsx; blogPosts sorted by date | Discovery listing, NO CHANGE. R01 article is included via collection. |
| /om-oss | app/om-oss/page.tsx, inline metadata/body | General browser-based document tool/PDF claim, CURRENTLY ACCURATE; NO CHANGE. |
| /kontakt | app/kontakt/page.tsx + components/ContactForm.tsx | Contact intent, no EHF capability claim; NO CHANGE. |

### SEO landing pages (18)

All rows are records `seoPages[slug=…]` in `content/seoPages.ts`; EHF is imported from `content/ehfProduct.ts:ehfSeoPage`. Collection metadata is authoritative, but several H1/body/FAQ values are overridden by the dedicated renderer.

| URL | Visible-content renderer/data | Review disposition |
| --- | --- | --- |
| /timeliste-mal | components/product/timelist/TimelistProductPage.tsx + content/timelistProduct.ts | Protected digital timesheet/template acquisition; NO CHANGE. |
| /timeliste-mal-pdf | components/product/timelist/SpecializedTimelistPage.tsx + content/specializedTimelists.ts | Printable timesheet intent; NO CHANGE; invoice-format law does not make timesheet PDFs obsolete. |
| /timeliste-uke | components/product/timelist/SpecializedTimelistPage.tsx + content/specializedTimelists.ts | Weekly work documentation; NO CHANGE. |
| /timeliste-ansatt | components/product/timelist/SpecializedTimelistPage.tsx + content/specializedTimelists.ts | Named-worker time documentation; NO CHANGE. |
| /timeliste-prosjekt | components/product/timelist/SpecializedTimelistPage.tsx + content/specializedTimelists.ts | Project time/cost basis; NO CHANGE; already supports workflow discovery. |
| /tilbud-mal | components/product/offer/OfferProductPage.tsx | Current offer tool; NO CHANGE. |
| /lage-tilbud | components/product/offer/OfferGuidePage.tsx | Offer creation tutorial; NO CHANGE. |
| /tilbud-eksempel | components/product/offer/OfferExamplePage.tsx | Read authentic offer example; NO CHANGE. |
| /fakturaprogram-gratis | components/product/invoice/InvoiceProductPage.tsx → ProductHero/InvoiceShowcase/PlanComparison/ProductFAQ + content/invoiceProduct.ts | Current free PDF invoice product; clarify format scope (004). |
| /hvordan-folge-opp-tilbud | components/product/offer/OfferGuidePage.tsx | Manual customer follow-up tutorial; NO CHANGE. |
| /lage-faktura | components/product/invoice/InvoiceGuidePage.tsx | Practical current PDF creation tutorial; boundary/link (006). |
| /faktura-eksempel | components/product/invoice/InvoiceExamplePage.tsx | Read Faktura 110; NO CHANGE, existing requirements link sufficient. |
| /faktura-krav | components/product/invoice/InvoiceRequirementsPage.tsx | General invoice-information requirements; format bridge (005). |
| /kontrakt-mal | components/product/contract/ContractProductPage.tsx | Current contract tool with legal-review caveat; NO CHANGE. |
| /kontrakt-handverker | components/product/contract/ContractGuidePage.tsx | Prepare scope/terms for trades; NO CHANGE. |
| /kontrakt-eksempel | components/product/contract/ContractGuidePage.tsx | Interpret contract document; NO CHANGE. |
| /hva-skal-en-kontrakt-inneholde | components/product/contract/ContractGuidePage.tsx | Contract checklist, not invoice-format guidance; NO CHANGE. |
| /ehf-faktura | components/product/ehf/EhfProductPage.tsx + content/ehfProduct.ts | Planned EHF commercial page; preserve pre-launch copy; deferred 014. |

### Articles (19)

All use `app/blogg/[slug]/page.tsx` and `content/blogPosts.ts:blogPosts[id=…]`. Additional product/example blocks use `components/blog/*`, `components/editorial/InvoiceFigure.tsx` and contract media components; those explain existing documents, not future EHF UI.

| URL | Record | Review disposition |
| --- | --- | --- |
| /blogg/nye-krav-til-e-fakturering-2027 | id=19, EHF-A01 | Accepted reform explainer/EHF-A01; NO CHANGE. |
| /blogg/gratis-timeliste-mal | id=9 | Protected no-login PDF template acquisition; NO CHANGE. |
| /blogg/gratis-fakturaprogram-handverkere | id=3 | Tradesperson free-product discovery; clarify current PDF scope (007); optional snippet (011). |
| /blogg/lage-tilbud-byggebransjen | id=1 | Construction offer scope; NO CHANGE. |
| /blogg/innhold-i-faktura | id=5 | Understand invoice fields; compact format distinction/link (008). |
| /blogg/feil-med-tilbud | id=6 | Offer mistakes checklist; NO CHANGE. |
| /blogg/effektiv-timeliste | id=7 | Efficient time-entry practice; NO CHANGE; existing workflow link sufficient. |
| /blogg/hvordan-lage-gratis-faktura | id=8 | Beginner free-invoice how-to; clarify summary/download and format boundary (001,009). |
| /blogg/lage-tilbudsdokument | id=10 | Offer document anatomy; NO CHANGE. |
| /blogg/forskjell-faktura-tilbud-timeliste | id=2 | Document definitions and when used; NO CHANGE; existing requirements link. |
| /blogg/folle-opp-tilbud | id=4 | Manual offer follow-up examples; NO CHANGE; preserve typo-bearing established slug. |
| /blogg/timeliste-for-handverkere | id=11 | Tradesperson time-entry routines; NO CHANGE. |
| /blogg/timeliste-og-faktura | id=12 | Work records → invoice workflow; one planned-EHF bridge (010). |
| /blogg/faktura-eksempel-sma-bedrifter | id=13 | Worked small-business invoice arithmetic; NO CHANGE. |
| /blogg/nar-sende-faktura | id=14 | Practical invoicing timing; clarify CTA only (002). |
| /blogg/tilbud-eller-pristilbud | id=15 | Clarify pricing basis; NO CHANGE. |
| /blogg/tilbud-vs-kontrakt | id=16 | Offer/acceptance/contract distinction; NO CHANGE. |
| /blogg/nar-trenger-du-kontrakt | id=17 | When a contract document helps; NO CHANGE. |
| /blogg/fra-tilbud-til-kontrakt-og-faktura | id=18 | Optional offer/contract/invoice routes; NO CHANGE; strong safeguards retained. |

### Categories (5)

`app/blogg/kategori/[category]/page.tsx` validates against `blogCategories`, filters articles by category and sorts by date. All five are intentional browsing pages, not additional EHF landing pages.

| URL | Record/H1 | Assessment |
| --- | --- | --- |
| /blogg/kategori/timeliste | blogCategories: Timeliste | NO CHANGE; title “Timeliste \| Blogg \| Jobbleder”; description “Artikler og guider om timeliste for brukere av Jobbleder.” |
| /blogg/kategori/faktura | blogCategories: Faktura | NO CHANGE; title “Faktura \| Blogg \| Jobbleder”; description “Artikler og guider om faktura for brukere av Jobbleder.” |
| /blogg/kategori/tilbud | blogCategories: Tilbud | NO CHANGE; title “Tilbud \| Blogg \| Jobbleder”; description “Artikler og guider om tilbud for brukere av Jobbleder.” |
| /blogg/kategori/kontrakt | blogCategories: Kontrakt | NO CHANGE; title “Kontrakt \| Blogg \| Jobbleder”; description “Artikler og guider om kontrakt for brukere av Jobbleder.” |
| /blogg/kategori/oversikt | blogCategories: Oversikt | NO CHANGE; title “Oversikt \| Blogg \| Jobbleder”; description “Artikler og guider om oversikt for brukere av Jobbleder.” |

### Shared communication, navigation and links

- `components/site/SiteChrome.tsx`: product menu/footer links Faktura → /fakturaprogram-gratis, Timeliste → /timeliste-mal, Tilbud → /tilbud-mal, Kontrakt → /kontrakt-mal. Resources: instructions/blog/about/contact. No EHF item is needed in pre-launch navigation.
- `components/Navbar.tsx` and `components/Footer.tsx` remain used by legacy/blog pages (and invoice product footer). Their generic document labels/login links make no EHF availability claim. Preserve both systems in this editorial phase.
- `components/site/Primitives.tsx`: current application CTA and login/Create account guidance. Retain existing registration paths; do not reinterpret account creation as EHF activation.
- `RelatedGuides` selects the first three topic pages plus other-topic pillars. /ehf-faktura is appended later in the Faktura collection, so its existence does not mean every article gets a direct EHF guide link. `RelatedBlogPosts` selects same-topic first, then fallbacks; EHF-A01 is first in current collection and can already appear for invoicing articles. A related card is not a substitute for a precise format caveat in a tutorial.
- Homepage already links both campaign destinations. EHF-A01 has one deliberate /ehf-faktura link; the EHF landing links the article twice and current product pages. Preserve these.
- Search also found old “Opprett tilbud, signer kontrakt og send faktura – alt på ett sted.” in `components/Hero.tsx`, “Send faktura” in `HowItWorks.tsx`, and “Send faktura basert på arbeid eller avtale.” in `Features.tsx`. Current app/component imports do not use those legacy components. They are **not current public-page findings**. No cleanup is proposed; audit them before any future reuse.
- Likewise the generic `seoPages['fakturaprogram-gratis'].sections` sentence defining a program as helping “opprette, organisere og sende fakturaer” is bypassed by InvoiceProductPage. Do not edit unused text and claim the visible landing was corrected.

## 3. Historical GSC baseline

**Owner-provided historical data only: 31 August–30 November 2026. No Search Console retrieval was performed.**

| Scope | Impressions | Clicks | CTR |
| --- | ---: | ---: | ---: |
| Domain | 12,868 | 355 | 2.76% |
| Queries containing faktura | 3,016 | 2 | approximately 0.07% |
| Combined historical hostname variants: /blogg/gratis-timeliste-mal | 4,806 | 319 | not supplied |

| Query | Impressions | Clicks | Average position |
| --- | ---: | ---: | ---: |
| gratis fakturaprogram | 699 | 1 | 31.97 |
| fakturaprogram gratis | 351 | 0 | 28.35 |
| fakturaprogram | 274 | 0 | 23.39 |
| hva er faktura | 233 | 0 | 27.86 |
| fakturaprogram håndverker | 196 | 1 | 10.72 |
| enkelt fakturaprogram | 38 | 0 | 9.82 |
| fakturaprogram bygg | 35 | 0 | 13.57 |

| Page | Impressions | Clicks |
| --- | ---: | ---: |
| /blogg/gratis-fakturaprogram-handverkere | 2,423 | 3 |
| /lage-faktura | 394 | 0 |
| /blogg/innhold-i-faktura | 318 | 0 |
| /blogg/timeliste-og-faktura | 71 | 1 |
| /faktura-krav | 47 | 0 |
| /fakturaprogram-gratis | 44 | 0 |
| /timeliste-mal | 1,491 | 18 |

The combined timesheet-article hostname metrics must not be treated as one newly measured canonical page or proof of a present canonical problem. No query-to-page attribution can be inferred from the separate aggregates. No current position, search volume, conversion rate or causal CTR explanation is asserted. The high article impressions justify careful review, not immediate title/URL changes.

## 4. Product communication findings

| Finding / exact current wording | Exact source/context | Classification / decision |
| --- | --- | --- |
| “Gratis fakturaprogram.” + “Ubegrenset fakturering.” | content/invoiceProduct.ts: headline; ProductHero visible H1 | CURRENTLY ACCURATE for existing invoice creation/PDF scope. Keep H1 and unlimited benefits. Clarify nearby format scope with 004. |
| “Opprett fakturaer med kundedetaljer, MVA og betalingsinformasjon. Lag så mange fakturaer du trenger – helt gratis.” | invoiceProduct.intro, hero | CURRENTLY ACCURATE repository product baseline, not evidence of free EHF. Preserve. |
| “Gratis PDF-er inneholder et Jobbleder-vannmerke.” | invoiceProduct.watermarkNote, hero/showcase | CURRENTLY ACCURATE; keep visible. |
| “Begge har ubegrenset fakturering. Free gir PDF-er med Jobbleder-vannmerke. Med Premium velger du enten egen firmalogo eller PDF uten grafisk profil og vannmerke. Dette er alternative utseendevalg.” | invoiceProduct.faqs[q='Hva er forskjellen mellom Free og Premium?']; ProductFAQ and FAQ schema | CURRENTLY ACCURATE. No entitlement changes authorized. |
| “Jobbleder sender ikke fakturaen for deg. Premium gir andre valg for PDF-profilen: egen firmalogo eller en ren PDF uten Jobbleder-merking.” | instructionGuides['opprett-faktura'].note, expanded instruction | CURRENTLY ACCURATE now; POST-LAUNCH UPDATE REQUIRED 012 only after confirmed sending launch. |
| “Last ned filen og send den selv til kunden på den måten dere foretrekker.” (full step in 003) | instructionGuides['opprett-faktura'].parts[0].steps[2] | CLARIFICATION RECOMMENDED: format choice cannot rest on preference alone. |
| “Generering og sending er to ulike handlinger.” | InvoiceGuidePage #generate-title | CURRENTLY ACCURATE; retain heading. 006 adds a format boundary without replacing the PDF workflow. |
| “Last ned fakturaen og del den selv.” | Homepage invoice detail, PDF row | CURRENTLY ACCURATE; homepage already has a pre-launch EHF notice. NO CHANGE. |
| “...uten nedlasting og uten kompliserte systemer.” (full summary in 001) | blogPosts id=8 summary, article intro/listing/Article.description | CLARIFICATION RECOMMENDED; software installation and PDF download differ. |
| “Vil du sende faktura raskere og mer oversiktlig? Prøv Jobbleder gratis.” | blogPosts id=14 CTA | POTENTIALLY MISLEADING as a standalone dispatch promise; 002 narrows verb to creation. Not proof that the whole article is false. |
| “I Jobbleder legger du inn egne kundeopplysninger og fakturalinjer, kontrollerer beløpene og genererer PDF. Du laster ned fakturaen og sender den manuelt. Oppretting og eksport er tilgjengelig i Free, med Jobbleder-vannmerke på PDF-en.” | seoPages['faktura-eksempel'].sections[2].paragraphs[1], rendered creation panel | CURRENTLY ACCURATE. Requirements link already exists. NO CHANGE. |
| “En betalingsplan i kontrakten oppretter ikke fakturaer automatisk.” (paragraph continues with manual workflow) | blogPosts id=18 under “Fra kontrakt til faktura”; parallel contractProduct FAQ and ContractProductPage note | CURRENTLY ACCURATE; EHF transport alone will not establish automatic billing. NO CHANGE. |
| “EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder.” | ehfProduct.availability; EhfAnnouncement availability; EHF-A01 note | CURRENTLY ACCURATE; retain all pre-launch safeguards. 013/014 deferred only. |
| “Enkeltpersonforetak kan benytte fakturaprogrammer og tjenester som støtter EHF.” | ehfProduct FAQ, generic explanation | CURRENTLY ACCURATE against accepted baseline; not a claim that current Jobbleder sends EHF. |
| “Jobbleder er ikke et fullstendig regnskapssystem.” | ehfProduct FAQ “Er Jobbleder et regnskapssystem?” | CURRENTLY ACCURATE product boundary; retain. |
| Future EHF pricing, Free/Premium access, sending/receiving or Peppol access-point status | No current approved entitlement statement found | OWNER DECISION REQUIRED before future claims; no fabricated restriction or launch date. |

Current generic “digitalt/nettleseren” descriptions mean browser-based work; they do not by themselves claim structured electronic invoicing. PDF offers, contracts and timesheets are not rendered obsolete by the invoice reform. ENK/AS relevance must depend on bookkeeping scope, transaction, recipient and exceptions, not company form alone. Current contract B2C/B2B selection describes contract types, not EHF eligibility.

## 5. Legal communication findings

Accepted communication baseline: EHF-A01 in current blogPosts, together with its final 02A.1 decision and sources. New proposed bridges deliberately refer readers there rather than duplicating a second legal guide.

Retain the distinctions: PDF versus structured electronic invoice; EHF versus all permissible electronic formats; bookkeeping-obligated business transactions versus consumers acting privately; recipient capability in the transition before 2030; general exceptions; 2030 receiving/digital-bookkeeping context; separate public-procurement requirements. Do not imply every company must use EHF exclusively from the same date.

No unverified turnover threshold or detailed § 1-2 eligibility conditions occur in current EHF-A01. The generic exceptions paragraph and direct Skatteetaten guidance remain. Historical mentions in the Phase 02 report intentionally document the removal, not current advice.

The full consolidated statutory text and complete § 1-2 conditions were **not independently verified** by this audit. Earlier Lovdata direct-access failures remain limitations; owner-supplied commencement review is not full verification of all exemptions. Official source references in EHF-A01 remain unchanged; no fresh external-resolution success is claimed.

This is editorial consistency analysis against the owner-accepted baseline, not new legal advice. Existing invoice numbering, MVA, correction, timing, contract acceptance and other sale-specific legal propositions are preserved, not re-certified. Any proposed future expansion into sector-specific exemptions, precise deadlines for a transaction, EHF receiving duties, accounting-system compliance or a numeric exemption requires **LEGAL VERIFICATION REQUIRED** in a separately authorized task. No such legal expansion is recommended as a 05B edit.

## 6. Detailed priority page assessments

Titles below include the root brand suffix. Canonical is the canonical origin plus the listed URL. No priority title, H1, canonical or URL replacement is proposed; 011 is the sole optional description change. Current metadata, FAQ questions/answers and direct editorial links below are extracted from current records. Shared navigation is described in section 2. Article FAQ fields are absent unless stated; do not invent FAQ blocks or schema.

### P0 — /fakturaprogram-gratis

**Intent/topic:** Commercial current free-invoice tool; topic free/unlimited PDF creation.

**Campaign role/disposition:** Current-product acquisition destination; 004 keeps it distinct from planned EHF.

- Source: content/seoPages.ts: seoPages[slug='fakturaprogram-gratis']; components/product/invoice/InvoiceProductPage.tsx → ProductHero/InvoiceShowcase/PlanComparison/ProductFAQ.
- Current H1: Gratis fakturaprogram. Ubegrenset fakturering.
- Current metadata title: Fakturaprogram gratis – lag faktura enkelt i Norge | Jobbleder
- Current meta description: Fakturaprogram gratis for håndverkere og små bedrifter. Lag faktura raskt i nettleseren og last ned som PDF.
- Existing CTA: Start gratis; Start gratis med Jobbleder → https://app.jobbleder.no/ (registration guidance retained).
- Relevant FAQ: “Er Jobbleder virkelig gratis?” — Ja. Du kan opprette et ubegrenset antall fakturaer gratis. PDF-er fra gratisversjonen inneholder et Jobbleder-vannmerke. / “Hvor mange fakturaer kan jeg lage gratis?” — Du kan lage så mange fakturaer du trenger. Gratisversjonen har ubegrenset fakturering. / “Har gratisversjonen vannmerke?” — Ja. Genererte PDF-er i gratisversjonen inneholder et Jobbleder-vannmerke. / “Kan jeg laste ned faktura som PDF?” — Ja. Du kan opprette en faktura og laste den ned som PDF i Jobbleder. / “Kan jeg legge til MVA?” — Ja. Du kan legge inn MVA på fakturalinjene sammen med beskrivelse, pris og antall. / “Må jeg registrere en konto?” — Ja. Opprett en konto for å komme i gang. Appen åpnes med innlogging; velg «Create account» for å registrere deg. / “Hva er forskjellen mellom Free og Premium?” — Begge har ubegrenset fakturering. Free gir PDF-er med Jobbleder-vannmerke. Med Premium velger du enten egen firmalogo eller PDF uten grafisk profil og vannmerke. Dette er alternative utseendevalg. / “Kan jeg lage faktura fra et tilbud?” — Ja. Du kan bruke et tilbud som grunnlag for en faktura. Kontroller informasjonen som overføres før du oppretter fakturaen.
- Existing direct record links: See renderer links below; collection body is bypassed.
- Renderer links: /faktura-eksempel, /faktura-krav; workflow cards /tilbud-mal, /timeliste-mal, /kontrakt-mal; in-page #slik-fungerer-det. Visible FAQs come from invoiceProduct, not seoPages.

### P0 — /faktura-krav

**Intent/topic:** Informational reference; required/bespoke invoice information.

**Campaign role/disposition:** General requirements authority; 005 delegates reform details to EHF-A01.

- Source: content/seoPages.ts: seoPages[slug='faktura-krav']; components/product/invoice/InvoiceRequirementsPage.tsx.
- Current H1: Faktura krav
- Current metadata title: Faktura krav – hva må en faktura inneholde? | Jobbleder
- Current meta description: Lær hvilke opplysninger en faktura bør inneholde og hvordan du lager en ryddig faktura for kunder i Norge.
- Existing CTA: Se oversikten (#opplysninger); Opprett faktura gratis → in-page overview / https://app.jobbleder.no/ (registration guidance retained).
- Relevant FAQ: “Hva må en faktura inneholde?” — En faktura skal blant annet ha fakturanummer, fakturadato, opplysninger om selger og kjøper, hva som er levert og i hvilket omfang, leveringsopplysninger, beløp, eventuell MVA og betalingsforfall. Enkelte opplysninger avhenger av virksomheten og salget. Bankkonto og betalingsreferanse er praktiske tillegg. / “Hvorfor er tydelige fakturakrav viktige?” — Tydelige opplysninger gjør det enklere å forstå fakturaen og reduserer risikoen for feil og spørsmål fra kunden. / “Kan Jobbleder hjelpe meg å lage ryddige fakturaer?” — Ja, Jobbleder gjør det enklere å sette opp faktura med en ryddig struktur.
- Existing direct record links: Se feltene i et fakturaeksempel → /faktura-eksempel; Slik oppretter du en faktura i Jobbleder → /instruksjoner#opprett-faktura; Se veiledningen for å rette en faktura → /instruksjoner#rette-en-faktura; Se hvordan du oppretter kreditnota → /instruksjoner#opprett-kreditnota
- Renderer links: /faktura-eksempel, /lage-faktura, /fakturaprogram-gratis, /instruksjoner#opprett-faktura; correction and official links from sections; other-topic resources.

### P0 — /lage-faktura

**Intent/topic:** Practical how-to; current invoice form → saved document/PDF.

**Campaign role/disposition:** Keep step tutorial; 006 states format boundary.

- Source: content/seoPages.ts: seoPages[slug='lage-faktura']; components/product/invoice/InvoiceGuidePage.tsx.
- Current H1: Lage faktura
- Current metadata title: Lage faktura – hvordan skrive en faktura enkelt | Jobbleder
- Current meta description: Lær hvordan du lager en faktura enkelt og riktig. Jobbleder gjør det raskt å opprette faktura i nettleseren.
- Existing CTA: Opprett faktura gratis → https://app.jobbleder.no/ (registration guidance retained).
- Relevant FAQ: “Hvordan lager jeg en faktura?” — Du fyller inn kundeinformasjon, beskriver arbeidet, legger inn pris og genererer fakturaen. / “Kan jeg lage faktura gratis?” — Ja, Jobbleder kan brukes gratis til å opprette faktura. / “Kan jeg laste ned faktura som PDF?” — Ja, du kan laste ned faktura som PDF og sende den videre.
- Existing direct record links: See renderer links below; collection body is bypassed.
- Renderer links: /instruksjoner#firma-og-fakturadetaljer, /instruksjoner#rette-en-faktura, /instruksjoner#tilbud-til-faktura, /instruksjoner#kontrakt-til-faktura, /instruksjoner#timeliste-til-faktura, /instruksjoner#opprett-faktura; /faktura-krav, /faktura-eksempel, /fakturaprogram-gratis; other-topic resources generated from collection.

### P0 — /blogg/gratis-fakturaprogram-handverkere

**Intent/topic:** Informational/commercial discovery for tradespeople seeking free software.

**Campaign role/disposition:** 007 scopes benefits; 011 optional snippet, separate owner decision.

- Source: content/blogPosts.ts: blogPosts[id=3, slug='gratis-fakturaprogram-handverkere']; app/blogg/[slug]/page.tsx.
- Current H1: Gratis fakturaprogram for håndverkere – her er et enkelt alternativ
- Current metadata title: Gratis fakturaprogram for håndverkere – enkelt og nettbasert | Jobbleder
- Current meta description: Opprett faktura raskt med et gratis fakturaprogram for håndverkere. Enkel løsning direkte i nettleseren.
- Existing editorial CTA/link text: Les mer om vårt gratis fakturaprogram → /fakturaprogram-gratis; Vil du komme i gang raskt? Opprett faktura gratis i Jobbleder.; Start gratis → https://app.jobbleder.no
- Relevant FAQ: No dedicated FAQ in this article; retain Article schema, no FAQPage expansion.
- Existing direct record links: Les mer om vårt gratis fakturaprogram → /fakturaprogram-gratis; Se et utfylt fakturaeksempel og forklaringen av feltene → /faktura-eksempel; Skill mellom fakturakrav, betingede opplysninger og praktiske tillegg → /faktura-krav
- Generated related articles: /blogg/nye-krav-til-e-fakturering-2027, /blogg/innhold-i-faktura, /blogg/hvordan-lage-gratis-faktura. Generated related guides: /fakturaprogram-gratis, /lage-faktura, /faktura-eksempel, /timeliste-mal, /tilbud-mal, /kontrakt-mal. Breadcrumbs also link / and /blogg.

### P0 — /blogg/innhold-i-faktura

**Intent/topic:** Beginner educational explanation of invoice fields and arithmetic.

**Campaign role/disposition:** 008 adds brief format distinction, not another reform article.

- Source: content/blogPosts.ts: blogPosts[id=5, slug='innhold-i-faktura']; app/blogg/[slug]/page.tsx.
- Current H1: Hva skal en faktura inneholde?
- Current metadata title: Hva skal en faktura inneholde? En enkel oversikt | Jobbleder
- Current meta description: Se hva en faktura bør inneholde, og hvordan du lager en tydelig og profesjonell faktura for kunder i Norge.
- Existing editorial CTA/link text: Opprett faktura gratis → https://app.jobbleder.no
- Relevant FAQ: No dedicated FAQ in this article; retain Article schema, no FAQPage expansion.
- Existing direct record links: Se oversikten over lovpålagte og praktiske fakturaopplysninger → /faktura-krav; Åpne fakturaeksemplet og se feltene i sammenheng → /faktura-eksempel
- Generated related articles: /blogg/nye-krav-til-e-fakturering-2027, /blogg/gratis-fakturaprogram-handverkere, /blogg/hvordan-lage-gratis-faktura. Generated related guides: /fakturaprogram-gratis, /lage-faktura, /faktura-eksempel, /timeliste-mal, /tilbud-mal, /kontrakt-mal. Breadcrumbs also link / and /blogg.

### P0 — /blogg/hvordan-lage-gratis-faktura

**Intent/topic:** Beginner free web-invoice creation; ENK/small businesses.

**Campaign role/disposition:** 001 clarifies download, 009 adds qualification; /lage-faktura remains detailed in-app tutorial.

- Source: content/blogPosts.ts: blogPosts[id=8, slug='hvordan-lage-gratis-faktura']; app/blogg/[slug]/page.tsx.
- Current H1: Hvordan lage en faktura gratis på nett?
- Current metadata title: Hvordan lage en faktura gratis på nett | Jobbleder
- Current meta description: Slik lager du en profesjonell faktura gratis på nett. Enkel oversikt over hva en faktura bør inneholde og hvordan du kommer i gang.
- Existing editorial CTA/link text: Les mer om hvordan du lager faktura → /lage-faktura; Vil du lage faktura gratis på nett? Prøv Jobbleder direkte i nettleseren.; Start gratis → https://app.jobbleder.no
- Relevant FAQ: No dedicated FAQ in this article; retain Article schema, no FAQPage expansion.
- Existing direct record links: Se den mer detaljerte oversikten over fakturakrav og betingede opplysninger → /faktura-krav; Les mer om hvordan du lager faktura → /lage-faktura
- Generated related articles: /blogg/nye-krav-til-e-fakturering-2027, /blogg/gratis-fakturaprogram-handverkere, /blogg/innhold-i-faktura. Generated related guides: /fakturaprogram-gratis, /lage-faktura, /faktura-eksempel, /timeliste-mal, /tilbud-mal, /kontrakt-mal. Breadcrumbs also link / and /blogg.

### P0 — /blogg/timeliste-og-faktura

**Intent/topic:** Workflow education; time records to checked invoice lines.

**Campaign role/disposition:** 010 is the natural preparation bridge; preserve four-category examples.

- Source: content/blogPosts.ts: blogPosts[id=12, slug='timeliste-og-faktura']; app/blogg/[slug]/page.tsx.
- Current H1: Timeliste og faktura – hvordan henger de sammen?
- Current metadata title: Timeliste og faktura – slik henger de sammen | Jobbleder
- Current meta description: Slik bruker du timeliste som grunnlag for tydeligere og enklere fakturaarbeid.
- Existing editorial CTA/link text: No standalone registration CTA in article blocks; existing guide/product links form the next step.
- Relevant FAQ: No dedicated FAQ in this article; retain Article schema, no FAQPage expansion.
- Existing direct record links: Følg knappene i veiledningen Timeliste → Faktura → /instruksjoner#timeliste-til-faktura; Se hvordan du dokumenterer timer per prosjekt → /timeliste-prosjekt; Se Timeliste-verktøyet og dokumenteksemplene → /timeliste-mal; Les om faktura i Jobbleder → /fakturaprogram-gratis
- Generated related articles: /blogg/gratis-timeliste-mal, /blogg/effektiv-timeliste, /blogg/timeliste-for-handverkere. Generated related guides: /timeliste-mal, /timeliste-mal-pdf, /timeliste-uke, /tilbud-mal, /fakturaprogram-gratis, /kontrakt-mal. Breadcrumbs also link / and /blogg.

### P1 — /faktura-eksempel

**Intent/topic:** Document/example intent; read the authentic Faktura 110.

**Campaign role/disposition:** NO CHANGE. Current general requirements link handles format follow-on; no need to decorate every example with EHF.

- Source: content/seoPages.ts: seoPages[slug='faktura-eksempel']; components/product/invoice/InvoiceExamplePage.tsx.
- Current H1: Faktura eksempel
- Current metadata title: Faktura eksempel – se hvordan en faktura kan se ut | Jobbleder
- Current meta description: Se et enkelt faktura eksempel og lær hvordan en profesjonell faktura bør bygges opp for små bedrifter og håndverkere.
- Existing CTA: Opprett faktura gratis → https://app.jobbleder.no/ (registration guidance retained).
- Relevant FAQ: “Hva viser et faktura eksempel?” — Et faktura eksempel viser hvordan informasjon, priser og beskrivelser kan settes opp i en tydelig faktura. / “Kan jeg bruke eksempelet som mal?” — Du kan bruke eksemplet til å forstå oppsettet. Bildet er ikke en blank eller redigerbar fakturamal. Når du lager din egen faktura, må du bruke egne opplysninger, riktig nummerering og opplysninger som passer salget. / “Kan jeg lage slike fakturaer i Jobbleder?” — Ja, Jobbleder gjør det enkelt å lage profesjonelle fakturaer i samme stil.
- Existing direct record links: Les om fakturakrav og betingede opplysninger → /faktura-krav; Se regnestykket i et småbedriftseksempel → /blogg/faktura-eksempel-sma-bedrifter; Følg opprettingen av en faktura steg for steg → /instruksjoner#opprett-faktura
- Renderer links: /lage-faktura, /fakturaprogram-gratis, /instruksjoner#opprett-faktura plus the record's requirements/blog example links; other-topic resources.

### P1 — /blogg/faktura-eksempel-sma-bedrifter

**Intent/topic:** Worked small-business scenario; arithmetic rather than primary document gallery.

**Campaign role/disposition:** NO CHANGE. Keep reciprocal links to full example and requirements.

- Source: content/blogPosts.ts: blogPosts[id=13, slug='faktura-eksempel-sma-bedrifter']; app/blogg/[slug]/page.tsx.
- Current H1: Faktura eksempel for små bedrifter – hva bør det vise?
- Current metadata title: Faktura eksempel for små bedrifter | Jobbleder
- Current meta description: Se hva et godt faktura eksempel bør vise, og hvordan små bedrifter kan lage tydelige fakturaer.
- Existing editorial CTA/link text: Opprett faktura gratis → https://app.jobbleder.no
- Relevant FAQ: No dedicated FAQ in this article; retain Article schema, no FAQPage expansion.
- Existing direct record links: Se hele Faktura 110 og forklaringen av dokumentfeltene → /faktura-eksempel; Les hva som er krav og hva som er praktiske tillegg → /faktura-krav
- Generated related articles: /blogg/nye-krav-til-e-fakturering-2027, /blogg/gratis-fakturaprogram-handverkere, /blogg/innhold-i-faktura. Generated related guides: /fakturaprogram-gratis, /lage-faktura, /faktura-eksempel, /timeliste-mal, /tilbud-mal, /kontrakt-mal. Breadcrumbs also link / and /blogg.

### P1 — /blogg/nar-sende-faktura

**Intent/topic:** Operational timing/payment routines; not invoice transport setup.

**Campaign role/disposition:** 002 corrects CTA implication only. No new deadline/advance-invoice rule.

- Source: content/blogPosts.ts: blogPosts[id=14, slug='nar-sende-faktura']; app/blogg/[slug]/page.tsx.
- Current H1: Når bør du sende faktura for å få raskere betaling?
- Current metadata title: Når bør du sende faktura for raskere betaling? | Jobbleder
- Current meta description: Lær hvorfor timing er viktig når du sender faktura, og hvordan gode rutiner kan gi raskere betaling.
- Existing editorial CTA/link text: Les mer om å lage faktura → /lage-faktura; Vil du sende faktura raskere og mer oversiktlig? Prøv Jobbleder gratis.; Start gratis → https://app.jobbleder.no
- Relevant FAQ: No dedicated FAQ in this article; retain Article schema, no FAQPage expansion.
- Existing direct record links: Kontroller fakturaopplysninger og betingelsene som gjelder salget → /faktura-krav; Les mer om å lage faktura → /lage-faktura
- Generated related articles: /blogg/nye-krav-til-e-fakturering-2027, /blogg/gratis-fakturaprogram-handverkere, /blogg/innhold-i-faktura. Generated related guides: /fakturaprogram-gratis, /lage-faktura, /faktura-eksempel, /timeliste-mal, /tilbud-mal, /kontrakt-mal. Breadcrumbs also link / and /blogg.

### P1 — /blogg/fra-tilbud-til-kontrakt-og-faktura

**Intent/topic:** Cross-document workflow education with optional conversion paths.

**Campaign role/disposition:** NO CHANGE pre-launch. Preserve manual delivery and contract legal-review caveat; EHF need not become a mandatory extra step.

- Source: content/blogPosts.ts: blogPosts[id=18, slug='fra-tilbud-til-kontrakt-og-faktura']; app/blogg/[slug]/page.tsx.
- Current H1: Fra tilbud til kontrakt og faktura – slik fungerer det
- Current metadata title: Fra tilbud til kontrakt og faktura – slik fungerer det | Jobbleder
- Current meta description: Se hvordan du bruker et tilbud som grunnlag for kontrakt og faktura, og hva du må kontrollere før dokumentene deles.
- Existing editorial CTA/link text: Se fakturaverktøyet i Jobbleder → /fakturaprogram-gratis
- Relevant FAQ: No dedicated FAQ in this article; retain Article schema, no FAQPage expansion.
- Existing direct record links: Se hvordan du lager tilbud i Jobbleder → /tilbud-mal; Les om kontraktsinnhold og valgene i Jobbleder → /kontrakt-mal; Forstå kontraktsdokumentets oppbygning før du bruker det → /kontrakt-eksempel; Følg tilbud-til-kontrakt-veiledningen steg for steg → /instruksjoner#lag-kontrakt-fra-tilbud; Se handlingene for kontrakt til faktura → /instruksjoner#kontrakt-til-faktura; Følg den direkte veien fra tilbud til faktura → /instruksjoner#tilbud-til-faktura; Les om fakturakrav og praktiske betalingsopplysninger → /faktura-krav; Se fakturaverktøyet i Jobbleder → /fakturaprogram-gratis
- Generated related articles: /blogg/forskjell-faktura-tilbud-timeliste, /blogg/nye-krav-til-e-fakturering-2027, /blogg/gratis-timeliste-mal. Generated related guides: /timeliste-mal, /tilbud-mal, /fakturaprogram-gratis, /kontrakt-mal. Breadcrumbs also link / and /blogg.

### P1 — /instruksjoner

**Intent/topic:** Task support for today's product and actual controls.

**Campaign role/disposition:** 003 clarifies current format selection; 012 waits for verified launch.

- Source: app/instruksjoner/page.tsx (metadata), InstructionsHub.tsx (H1/UI), instructionContent.ts records and instructionGuides.ts overrides. Current H1: “Instruksjoner for Jobbleder.” (line break before “for”).
- Title: Instruksjoner for Jobbleder | Jobbleder.
- Description: Lær hvordan du bruker Jobbleder til å opprette faktura, tilbud, timelister og kontrakter, registrere arbeidsøkter og holde oversikt over prosjekter, kunder og rapporter.
- CTA: “Åpne Jobbleder” → https://app.jobbleder.no/ with login/Create account guidance. No standalone FAQ or FAQPage added by this renderer.
- Task links: #legg-til-en-arbeidsokt, #opprett-faktura, #opprett-tilbud, #opprett-kontrakt; workflowLinks includes timeliste/tilbud/kontrakt conversions. Invoice guide links /fakturaprogram-gratis and #lag-faktura-fra-dokument; resource area maps seoPages. Preserve fragment IDs, media and instructions.

## 7. Search intent and cannibalization assessment

This is a **potential overlap assessment**, not a diagnosis of measured ranking cannibalization. There is no current query-by-page/time-series GSC export.

| Cluster | Distinct roles to preserve | Assessment/action |
| --- | --- | --- |
| /fakturaprogram-gratis ↔ free-program tradesperson article | Product specifications/current Free conversion ↔ editorial discovery for trades | Real topical overlap. Product remains commercial hub; article introduces it. Existing article-to-product link retained. 007 makes scope explicit; 011 optional. Do not replace either H1 with EHF keywords. |
| /lage-faktura ↔ /blogg/hvordan-lage-gratis-faktura | Detailed current UI tutorial ↔ beginner free-web approach | Keep the existing blog-to-guide handoff. 001/009 clarify scope without duplicating the detailed app walkthrough. |
| /faktura-krav ↔ /blogg/innhold-i-faktura | Requirements reference with conditional checklist/sources ↔ plain-language field explanation | Keep general legal detail on requirements page; article links there. One short format bridge per relevant page; not a second reform guide. |
| /faktura-eksempel ↔ /blogg/faktura-eksempel-sma-bedrifter | Full authentic document/field interpretation ↔ worked price/MVA scenario | Already differentiated by actual renderer/body; preserve reciprocal links. NO CHANGE. |
| EHF-A01 ↔ /ehf-faktura | Educational reform scope/transition/exceptions ↔ planned product, explicit unavailable status | Healthy complementary roles. Keep reform dates/legal explanation concentrated in A01 and availability/commercial scope on EHF page. Existing reciprocal links retained. |
| /timeliste-mal ↔ /blogg/gratis-timeliste-mal | Current digital tool and template choices ↔ immediate no-login template download | Protected assets; preserve distinct CTA paths and downloadable templates. Historical performance argues against speculative EHF optimization. |
| Offer follow-up and contract clusters | Document preparation, examples and manual customer dialogue | Existing topical overlap predates EHF; no campaign-driven consolidation, redirect or metadata change justified. |

No URL change, redirect, canonical reassignment, noindex, new EHF cluster article, site-wide anchor replacement or navigation/footer change is recommended. Future measurements should compare the same canonical/hostname filters and page/query groups across comparable periods after a separately authorized implementation. Do not label all low-CTR impressions as lost conversions; no conversion metric was supplied.

## 8. Protected content assessment

### /timeliste-mal

- Actual visible H1 in TimelistProductPage: **Timeliste mal (gratis). Fra arbeidstimer til ferdig faktura.** The collection H1 is shorter; do not mistake that record for the visible H1.
- Metadata title: **Timeliste mal – gratis og enkel timeliste (PDF / nett) | Jobbleder**.
- Description: **Gratis timeliste mal for håndverkere og små bedrifter. Lag timeliste raskt, last ned som PDF og få full oversikt.**
- Source: content/seoPages.ts record + content/timelistProduct.ts + components/product/timelist/TimelistProductPage.tsx.
- Current CTAs: “Lag timeliste gratis” → application; “Last ned PDF-mal” → #pdf-maler; final “Start gratis med Jobbleder”.
- Existing invoice section #timeliste-til-faktura already links /fakturaprogram-gratis. It explicitly says the user chooses generation/download; its caption states the result is not automatic dispatch. FAQs cover free/PDF, invoice conversion, four separate categories, kilometer and optional manual creation.
- A small link to /blogg/timeliste-og-faktura could be editorially relevant after that invoice example, but the existing product/instruction links already serve the next step. **Not recommended in this phase; no exact modification is proposed.** Any later proposal requires explicit owner approval because this is protected content.

### /blogg/gratis-timeliste-mal

- Source: content/blogPosts.ts id=9; TimelistContents.tsx and TimelistComparison.tsx supply supporting document/workflow blocks.
- H1: **Timeliste mal (PDF) – gratis nedlasting uten innlogging**.
- Title: **Gratis timeliste mal (PDF) – last ned uten innlogging | Jobbleder**.
- Description: **Last ned gratis timeliste mal PDF uten innlogging. Velg mellom tom mal eller siste uke – og oppdag når digital timeliste kan være et bedre valg.**
- Direct download CTAs: “Last ned tom timeliste-mal (PDF)” and “Last ned timeliste for siste uke (PDF)”. TimelistComparison already explains checking/converting the timesheet and links /timeliste-mal#registrer-pa-mobil.
- A workflow-explainer link could fit after the conversion explanation, but provides no necessary correction and could distract from the high-value download task. **NO CHANGE recommended.** No EHF legal/promotional section.

Both retain /downloads/timeliste-mal-jobbleder.pdf and https://laskowskicreative.no/api/jobbleder/user/documents/oneweek-timelist. The static PDF exists in the checkout; the external weekly generator was not called. Existing URLs, H1s, metadata, main text, CTA/functionality/assets are preserved. No report recommendation authorizes editing these pages.

## 9. Internal linking opportunity matrix

Only links attached to approved change IDs should be considered for 05B. They are local contextual links attached to a clarification; broader internal-linking work remains reserved for GROWTH.EHF.07. No unpublished destination is proposed. Add a link once at the specified location; do not duplicate it in header/footer/FAQ. All destination routes exist in current collections.

| Change | Source URL | Destination | Norwegian anchor | Exact placement | Justification / priority |
| --- | --- | --- | --- | --- | --- |
| EHF05-004 | /fakturaprogram-gratis | /blogg/nye-krav-til-e-fakturering-2027 | Les om fakturaformat og de nye kravene | Replace that paragraph in PDF showcase. Add two plain text links after the existing requirements link. | Clarify the current free/unlimited product scope without changing its H1, benefits, FAQ or conversion path. / P0 |
| EHF05-004 | /fakturaprogram-gratis | /ehf-faktura | Se hva vi forbereder innen EHF | Replace that paragraph in PDF showcase. Add two plain text links after the existing requirements link. | Clarify the current free/unlimited product scope without changing its H1, benefits, FAQ or conversion path. / P0 |
| EHF05-005 | /faktura-krav | /blogg/nye-krav-til-e-fakturering-2027 | Les om elektronisk fakturering, overgangsregler og unntak | Keep quoted note verbatim. ADD proposed paragraph immediately after it, then the link; do not change sections-array ordering. | Separate content requirements from delivery format. Keep the general requirements checklist authoritative for its intent. / P0 |
| EHF05-006 | /lage-faktura | /blogg/nye-krav-til-e-fakturering-2027 | Se når PDF og elektronisk faktura er aktuelle | Keep quoted paragraph unchanged. ADD proposed paragraph below it in step 5 and then the link. | Add a boundary to an otherwise accurate tutorial; do not pretend EHF can be sent from the current interface. / P0 |
| EHF05-007 | /blogg/gratis-fakturaprogram-handverkere | /ehf-faktura | Les om EHF-støtten vi forbereder | Keep quoted paragraph. ADD proposed paragraph after the following four-item benefits list, before «Hvorfor velge en nettbasert løsning?», then the link. | Highest-impression supplied invoicing page should clearly describe current free scope without becoming an EHF landing page. / P0 |
| EHF05-008 | /blogg/innhold-i-faktura | /blogg/nye-krav-til-e-fakturering-2027 | Les om de nye kravene til elektronisk fakturering | Keep quoted paragraph. ADD proposed paragraph and link immediately after it, before «Opprett faktura gratis». | Bridge an invoice-field explainer to the reform article while preserving the detailed general requirements destination. / P0 |
| EHF05-009 | /blogg/hvordan-lage-gratis-faktura | /blogg/nye-krav-til-e-fakturering-2027 | Undersøk hvilke fakturakrav som gjelder fra 2027 | Keep quoted note. ADD proposed paragraph and link immediately below it, before the CTA. | Qualify the broad ENK/free how-to without implying an ENK exemption or changing its creation instructions. / P0 |
| EHF05-010 | /blogg/timeliste-og-faktura | /ehf-faktura | Se hvordan EHF er planlagt inn i arbeidsflyten | Keep quoted paragraph and both following existing links. ADD proposed paragraph and one text link after those links. | A workflow-led bridge is more relevant here than an inserted legal section. Leave all five current steps intact. / P1 |
| Existing — NO CHANGE | /blogg/nye-krav-til-e-fakturering-2027 | /blogg/timeliste-og-faktura | Existing contextual label retained verbatim | Existing preparation section | Already supplies reform → work-documentation bridge; no duplicate needed. |
| Existing — NO CHANGE | /blogg/effektiv-timeliste | /blogg/timeliste-og-faktura | Fra timeliste til faktura: hva du bør kontrollere | After “Når timene skal brukes videre” paragraph | Natural workflow connection already present; keep it. |
| Existing — NO CHANGE | /blogg/gratis-fakturaprogram-handverkere | /fakturaprogram-gratis | Les mer om vårt gratis fakturaprogram | Existing product handoff | Preserve commercial hub role; no duplicate anchor. |
| Declined protected-page candidate | /timeliste-mal and /blogg/gratis-timeliste-mal | /blogg/timeliste-og-faktura | No new anchor proposed | Existing conversion explanation would be the only natural location | Existing links suffice; leave protected pages unchanged. Any later edit needs explicit owner approval. |

## 10. Exact proposed Norwegian content changes

These records are proposals, **not applied changes**. For additions, the “existing wording” is the exact retained placement anchor, not text to delete. Each record defines its action explicitly. Keep H1, metadata, canonical, published date, sources, disclaimer, existing links and primary CTA unless the specific record expressly names one field. Risk follows section 11. A source selector plus unique quoted wording is the implementation locator; line numbers are deliberately not treated as stable content IDs.

### EHF05-001 — PRE-LAUNCH — P1 — MEDIUM

- **Public URL:** /blogg/hvordan-lage-gratis-faktura
- **Source file:** `content/blogPosts.ts`
- **Content record identifier:** `blogPosts[id=8].summary`
- **Finding classification:** CLARIFICATION RECOMMENDED
- **Action / exact placement:** Replace summary only; no seoDescription/title/H1 change.

**Exact existing Norwegian wording:**

> Lær hvordan du kan lage en profesjonell faktura gratis på nett, uten nedlasting og uten kompliserte systemer.

**Exact proposed Norwegian Bokmål wording:**

> Lær hvordan du kan lage en profesjonell faktura gratis på nett, uten å installere et program. Du kan laste ned den ferdige fakturaen som PDF.

- **Reason:** «Uten nedlasting» can mean no PDF download although the body requires one. Clarify software installation versus document download.
- **Proposed links:** None added. Existing links retained.
- **Search intent impact:** Preserves existing query/topic, URL, H1, title and meta description. Added bridges are subordinate to the current task.
- **Product communication impact:** Clarifies PDF download versus program installation; current product unchanged.
- **Legal verification requirements:** No new legal claim. Summary also feeds Article.description and listing cards; verify those in 05B.
- **Risk / priority:** MEDIUM / P1
- **Recommended implementation phase:** GROWTH.EHF.05B Batch A, only after approval of this individual ID.

### EHF05-002 — PRE-LAUNCH — P1 — MEDIUM

- **Public URL:** /blogg/nar-sende-faktura
- **Source file:** `content/blogPosts.ts`
- **Content record identifier:** `blogPosts[id=14].blocks[type=cta]`
- **Finding classification:** POTENTIALLY MISLEADING
- **Action / exact placement:** Replace the CTA callout near article end; retain Start gratis link.

**Exact existing Norwegian wording:**

> Vil du sende faktura raskere og mer oversiktlig? Prøv Jobbleder gratis.

**Exact proposed Norwegian Bokmål wording:**

> Vil du lage faktura raskere og få bedre oversikt? Prøv Jobbleder gratis.

- **Reason:** The standalone sending-oriented CTA can suggest an in-app dispatch capability; current product creates PDFs for manual delivery.
- **Proposed links:** None added. Existing links retained.
- **Search intent impact:** Preserves existing query/topic, URL, H1, title and meta description. Added bridges are subordinate to the current task.
- **Product communication impact:** Avoids implying current automated dispatch.
- **Legal verification requirements:** No new legal claim. Preserve the article's existing qualified timing advice.
- **Risk / priority:** MEDIUM / P1
- **Recommended implementation phase:** GROWTH.EHF.05B Batch A, only after approval of this individual ID.

### EHF05-003 — PRE-LAUNCH — P0 — MEDIUM

- **Public URL:** /instruksjoner#opprett-faktura
- **Source file:** `content/instructionGuides.ts`
- **Content record identifier:** `instructionGuides['opprett-faktura'].parts[0].steps[2].text`
- **Finding classification:** CLARIFICATION RECOMMENDED
- **Action / exact placement:** Replace step «Lagre eller generer PDF.» text only; keep image/caption and the accurate sending note.

**Exact existing Norwegian wording:**

> Velg Lagre for å lagre dokumentet, eller Generer når du vil lage PDF. Last ned filen og send den selv til kunden på den måten dere foretrekker.

**Exact proposed Norwegian Bokmål wording:**

> Velg Lagre for å lagre dokumentet, eller Generer når du vil lage PDF. Last ned filen og send den selv til kunden når PDF er et egnet fakturaformat. Kontroller hvilke krav som gjelder for kunden og salget.

- **Reason:** Personal preference alone is an incomplete format-selection instruction as the reform approaches. Preserve the manual PDF workflow.
- **Proposed links:** None added. Existing links retained.
- **Search intent impact:** Preserves existing query/topic, URL, H1, title and meta description. Added bridges are subordinate to the current task.
- **Product communication impact:** Keeps current manual PDF creation/Free benefits and distinguishes future EHF availability where mentioned.
- **Legal verification requirements:** Reuse the accepted EHF-A01 qualifications only; no new statutory interpretation. Owner editorial review before implementation.
- **Risk / priority:** MEDIUM / P0
- **Recommended implementation phase:** GROWTH.EHF.05B Batch A, only after approval of this individual ID.

### EHF05-004 — PRE-LAUNCH — P0 — MEDIUM

- **Public URL:** /fakturaprogram-gratis
- **Source file:** `components/product/invoice/InvoiceShowcase.tsx`
- **Content record identifier:** `InvoiceShowcase, paragraph following #pdf-tittel`
- **Finding classification:** CLARIFICATION RECOMMENDED
- **Action / exact placement:** Replace that paragraph in PDF showcase. Add two plain text links after the existing requirements link.

**Exact existing Norwegian wording:**

> Samle opplysningene i en faktura og last ned dokumentet som PDF. Du fyller inn detaljene, og kan kontrollere innholdet før du oppretter fakturaen.

**Exact proposed Norwegian Bokmål wording:**

> Dagens Jobbleder lar deg opprette og laste ned faktura som PDF. PDF er ikke det samme som en strukturert elektronisk faktura. EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder.

- **Reason:** Clarify the current free/unlimited product scope without changing its H1, benefits, FAQ or conversion path.
- **Proposed links:** “Les om fakturaformat og de nye kravene” → `/blogg/nye-krav-til-e-fakturering-2027`; “Se hva vi forbereder innen EHF” → `/ehf-faktura`
- **Search intent impact:** Preserves existing query/topic, URL, H1, title and meta description. Added bridges are subordinate to the current task.
- **Product communication impact:** Keeps current manual PDF creation/Free benefits and distinguishes future EHF availability where mentioned.
- **Legal verification requirements:** Reuse the accepted EHF-A01 qualifications only; no new statutory interpretation. Owner editorial review before implementation.
- **Risk / priority:** MEDIUM / P0
- **Recommended implementation phase:** GROWTH.EHF.05B Batch B, only after approval of this individual ID.

### EHF05-005 — PRE-LAUNCH — P0 — LOW

- **Public URL:** /faktura-krav
- **Source file:** `components/product/invoice/InvoiceRequirementsPage.tsx`
- **Content record identifier:** `InvoiceRequirementsPage #betingede-krav, after existing note`
- **Finding classification:** CLARIFICATION RECOMMENDED
- **Action / exact placement:** Keep quoted note verbatim. ADD proposed paragraph immediately after it, then the link; do not change sections-array ordering.

**Exact existing Norwegian wording:**

> Også tidspunktet for fakturering og andre dokumentasjonskrav må vurderes ut fra salget og reglene som gjelder. Fakturadato, leveringsdato og betalingsforfall er forskjellige opplysninger.

**Exact proposed Norwegian Bokmål wording:**

> Krav til opplysningene i fakturaen må skilles fra krav til fakturaformatet. Fra 1. januar 2027 innføres nye krav til elektronisk fakturering mellom bokføringspliktige virksomheter, med overgangsregler og unntak. En vanlig PDF er ikke en strukturert elektronisk faktura.

- **Reason:** Separate content requirements from delivery format. Keep the general requirements checklist authoritative for its intent.
- **Proposed links:** “Les om elektronisk fakturering, overgangsregler og unntak” → `/blogg/nye-krav-til-e-fakturering-2027`
- **Search intent impact:** Preserves existing query/topic, URL, H1, title and meta description. Added bridges are subordinate to the current task.
- **Product communication impact:** Keeps current manual PDF creation/Free benefits and distinguishes future EHF availability where mentioned.
- **Legal verification requirements:** Reuse the accepted EHF-A01 qualifications only; no new statutory interpretation. Owner editorial review before implementation.
- **Risk / priority:** LOW / P0
- **Recommended implementation phase:** GROWTH.EHF.05B Batch B, only after approval of this individual ID.

### EHF05-006 — PRE-LAUNCH — P0 — LOW

- **Public URL:** /lage-faktura
- **Source file:** `components/product/invoice/InvoiceGuidePage.tsx`
- **Content record identifier:** `InvoiceGuidePage #generer-og-del, step 5`
- **Finding classification:** CLARIFICATION RECOMMENDED
- **Action / exact placement:** Keep quoted paragraph unchanged. ADD proposed paragraph below it in step 5 and then the link.

**Exact existing Norwegian wording:**

> Når PDF-en er klar, bruker du PDF-visningen i nettleseren til å lagre eller laste ned filen. Kontroller dokumentet og send det selv til kunden, for eksempel som vedlegg i en e-post du sender utenfor Jobbleder.

**Exact proposed Norwegian Bokmål wording:**

> PDF kan brukes i situasjoner der det ikke gjelder krav om strukturert elektronisk fakturering, forutsatt at øvrige fakturakrav er oppfylt. Kontroller hvilke krav som gjelder for kunden før du velger fakturaformat.

- **Reason:** Add a boundary to an otherwise accurate tutorial; do not pretend EHF can be sent from the current interface.
- **Proposed links:** “Se når PDF og elektronisk faktura er aktuelle” → `/blogg/nye-krav-til-e-fakturering-2027`
- **Search intent impact:** Preserves existing query/topic, URL, H1, title and meta description. Added bridges are subordinate to the current task.
- **Product communication impact:** Keeps current manual PDF creation/Free benefits and distinguishes future EHF availability where mentioned.
- **Legal verification requirements:** Reuse the accepted EHF-A01 qualifications only; no new statutory interpretation. Owner editorial review before implementation.
- **Risk / priority:** LOW / P0
- **Recommended implementation phase:** GROWTH.EHF.05B Batch B, only after approval of this individual ID.

### EHF05-007 — PRE-LAUNCH — P0 — LOW

- **Public URL:** /blogg/gratis-fakturaprogram-handverkere
- **Source file:** `content/blogPosts.ts`
- **Content record identifier:** `blogPosts[id=3], paragraph under «Et enklere alternativ for håndverkere»`
- **Finding classification:** CLARIFICATION RECOMMENDED
- **Action / exact placement:** Keep quoted paragraph. ADD proposed paragraph after the following four-item benefits list, before «Hvorfor velge en nettbasert løsning?», then the link.

**Exact existing Norwegian wording:**

> Med Jobbleder kan du lage faktura direkte i nettleseren. Løsningen er laget for små bedrifter og håndverkere som trenger et enkelt system for faktura, tilbud og timelister samlet på ett sted.

**Exact proposed Norwegian Bokmål wording:**

> I dagens Jobbleder kan du opprette et ubegrenset antall fakturaer gratis og laste dem ned som PDF med Jobbleder-vannmerke. Du sender filen selv til kunden. EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder.

- **Reason:** Highest-impression supplied invoicing page should clearly describe current free scope without becoming an EHF landing page.
- **Proposed links:** “Les om EHF-støtten vi forbereder” → `/ehf-faktura`
- **Search intent impact:** Preserves existing query/topic, URL, H1, title and meta description. Added bridges are subordinate to the current task.
- **Product communication impact:** Keeps current manual PDF creation/Free benefits and distinguishes future EHF availability where mentioned.
- **Legal verification requirements:** Product consistency only; do not add a legal eligibility claim or suggest Free EHF. Verify current Free benefits remain unchanged.
- **Risk / priority:** LOW / P0
- **Recommended implementation phase:** GROWTH.EHF.05B Batch B, only after approval of this individual ID.

### EHF05-008 — PRE-LAUNCH — P0 — LOW

- **Public URL:** /blogg/innhold-i-faktura
- **Source file:** `content/blogPosts.ts`
- **Content record identifier:** `blogPosts[id=5], after final manual-PDF product paragraph`
- **Finding classification:** CLARIFICATION RECOMMENDED
- **Action / exact placement:** Keep quoted paragraph. ADD proposed paragraph and link immediately after it, before «Opprett faktura gratis».

**Exact existing Norwegian wording:**

> Jobbleder lar deg opprette faktura og eksportere PDF i Free. PDF-en har Jobbleder-vannmerke; Premium gir andre valg for firmalogo og PDF-profil. Du kontrollerer og laster ned fakturaen, og sender den selv til kunden.

**Exact proposed Norwegian Bokmål wording:**

> Opplysningene i fakturaen og formatet den sendes i er to forskjellige spørsmål. En vanlig PDF er ikke en strukturert elektronisk faktura. De nye kravene til elektronisk fakturering har overgangsregler og unntak.

- **Reason:** Bridge an invoice-field explainer to the reform article while preserving the detailed general requirements destination.
- **Proposed links:** “Les om de nye kravene til elektronisk fakturering” → `/blogg/nye-krav-til-e-fakturering-2027`
- **Search intent impact:** Preserves existing query/topic, URL, H1, title and meta description. Added bridges are subordinate to the current task.
- **Product communication impact:** Keeps current manual PDF creation/Free benefits and distinguishes future EHF availability where mentioned.
- **Legal verification requirements:** Reuse the accepted EHF-A01 qualifications only; no new statutory interpretation. Owner editorial review before implementation.
- **Risk / priority:** LOW / P0
- **Recommended implementation phase:** GROWTH.EHF.05B Batch B, only after approval of this individual ID.

### EHF05-009 — PRE-LAUNCH — P0 — LOW

- **Public URL:** /blogg/hvordan-lage-gratis-faktura
- **Source file:** `content/blogPosts.ts`
- **Content record identifier:** `blogPosts[id=8], after PDF delivery note`
- **Finding classification:** CLARIFICATION RECOMMENDED
- **Action / exact placement:** Keep quoted note. ADD proposed paragraph and link immediately below it, before the CTA.

**Exact existing Norwegian wording:**

> Kontroller kunde, datoer, fakturalinjer, MVA og betalingsinformasjon før du genererer PDF-en. Nedlasting og sending til kunden er separate handlinger; du sender filen selv utenfor Jobbleder.

**Exact proposed Norwegian Bokmål wording:**

> PDF kan fortsatt brukes når det ikke gjelder krav om strukturert elektronisk fakturering, forutsatt at øvrige fakturakrav er oppfylt. EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder.

- **Reason:** Qualify the broad ENK/free how-to without implying an ENK exemption or changing its creation instructions.
- **Proposed links:** “Undersøk hvilke fakturakrav som gjelder fra 2027” → `/blogg/nye-krav-til-e-fakturering-2027`
- **Search intent impact:** Preserves existing query/topic, URL, H1, title and meta description. Added bridges are subordinate to the current task.
- **Product communication impact:** Keeps current manual PDF creation/Free benefits and distinguishes future EHF availability where mentioned.
- **Legal verification requirements:** Reuse the accepted EHF-A01 qualifications only; no new statutory interpretation. Owner editorial review before implementation.
- **Risk / priority:** LOW / P0
- **Recommended implementation phase:** GROWTH.EHF.05B Batch B, only after approval of this individual ID.

### EHF05-010 — PRE-LAUNCH — P1 — LOW

- **Public URL:** /blogg/timeliste-og-faktura
- **Source file:** `content/blogPosts.ts`
- **Content record identifier:** `blogPosts[id=12], after final Free/Premium paragraph`
- **Finding classification:** CURRENTLY ACCURATE
- **Action / exact placement:** Keep quoted paragraph and both following existing links. ADD proposed paragraph and one text link after those links.

**Exact existing Norwegian wording:**

> Arbeidsregistreringer, timelister, PDF-eksport og konvertering til faktura er med i Free. Free-PDF-er har Jobbleder-vannmerke. Med Premium kan du fjerne merkingen og bruke egen firmalogo.

**Exact proposed Norwegian Bokmål wording:**

> Et kontrollert fakturagrunnlag er nyttig uansett hvilket format fakturaen skal sendes i. Jobbleder forbereder støtte for EHF-fakturering. Funksjonaliteten er under utvikling og er foreløpig ikke tilgjengelig.

- **Reason:** A workflow-led bridge is more relevant here than an inserted legal section. Leave all five current steps intact.
- **Proposed links:** “Se hvordan EHF er planlagt inn i arbeidsflyten” → `/ehf-faktura`
- **Search intent impact:** Preserves existing query/topic, URL, H1, title and meta description. Added bridges are subordinate to the current task.
- **Product communication impact:** Keeps current manual PDF creation/Free benefits and distinguishes future EHF availability where mentioned.
- **Legal verification requirements:** Product consistency only. No promise that every stage or future EHF feature is required.
- **Risk / priority:** LOW / P1
- **Recommended implementation phase:** GROWTH.EHF.05B Batch B, only after approval of this individual ID.

### EHF05-011 — OWNER DECISION — P2 — HIGH

- **Public URL:** /blogg/gratis-fakturaprogram-handverkere
- **Source file:** `content/blogPosts.ts`
- **Content record identifier:** `blogPosts[id=3].seoDescription`
- **Finding classification:** OWNER DECISION REQUIRED
- **Action / exact placement:** Replace seoDescription only IF separately approved; preserve URL/H1/seoTitle. This updates social descriptions through the shared helper.

**Exact existing Norwegian wording:**

> Opprett faktura raskt med et gratis fakturaprogram for håndverkere. Enkel løsning direkte i nettleseren.

**Exact proposed Norwegian Bokmål wording:**

> Gratis fakturaprogram for håndverkere. Lag og last ned faktura som PDF i nettleseren. Free gir ubegrenset fakturering med Jobbleder-vannmerke.

- **Reason:** Optional more explicit current-product snippet on a historically visible page. Historical data alone does not establish that this description caused low CTR.
- **Proposed links:** None added. Existing links retained.
- **Search intent impact:** Description/social snippet changes on the same topic; potential search presentation impact, no proven uplift. URL, H1 and title remain.
- **Product communication impact:** Keeps current manual PDF creation/Free benefits and distinguishes future EHF availability where mentioned.
- **Legal verification requirements:** No new legal claim. No ranking or CTR improvement is promised.
- **Risk / priority:** HIGH / P2
- **Recommended implementation phase:** GROWTH.EHF.05B Batch C, only after approval of this individual ID.

### EHF05-012 — POST-LAUNCH — P1 — MEDIUM

- **Public URL:** /instruksjoner#opprett-faktura
- **Source file:** `content/instructionGuides.ts`
- **Content record identifier:** `instructionGuides['opprett-faktura'].note`
- **Finding classification:** POST-LAUNCH UPDATE REQUIRED
- **Action / exact placement:** POST-LAUNCH replacement only, then add link to EHF page below the note. Does not create instructions for unverified UI.

**Exact existing Norwegian wording:**

> Jobbleder sender ikke fakturaen for deg. Premium gir andre valg for PDF-profilen: egen firmalogo eller en ren PDF uten Jobbleder-merking.

**Exact proposed Norwegian Bokmål wording:**

> Denne veiledningen viser hvordan du lager og laster ned en PDF som du sender selv. Se EHF-siden for oppdatert informasjon om tilgjengelig EHF-funksjonalitet. Premium gir andre valg for PDF-profilen: egen firmalogo eller en ren PDF uten Jobbleder-merking.

- **Reason:** If sending launches, the absolute no-sending statement becomes too broad. Keep it now; scope the PDF guide after confirmed launch.
- **Proposed links:** “Se tilgjengelig EHF-funksjonalitet” → `/ehf-faktura`
- **Search intent impact:** Current role/URL preserved; availability text must be truthful at release. Not a new ranking target.
- **Product communication impact:** Deferred until real feature availability/terms are approved. No receiving, free/unlimited EHF or automatic recurring-billing claim.
- **Legal verification requirements:** Requires owner confirmation of actual sending availability and approved product scope. Preserve current Premium claim only if still accurate.
- **Risk / priority:** MEDIUM / P1
- **Recommended implementation phase:** Separately authorized post-launch content release; excluded from pre-launch 05B.

### EHF05-013 — POST-LAUNCH — P1 — MEDIUM

- **Public URL:** /
- **Source file:** `components/home/EhfAnnouncement.tsx`
- **Content record identifier:** `EhfAnnouncement, all copy nodes; two existing CTA labels/destinations retained`
- **Finding classification:** POST-LAUNCH UPDATE REQUIRED
- **Action / exact placement:** Conditional POST-LAUNCH full text replacement: badge, H2, intro, one body paragraph as proposed; remove second old body paragraph and old unavailable notice. Existing two CTAs retained verbatim. Landing page must state precise access/limits before this executes.

**Exact existing Norwegian wording:**

> Kommer til Jobbleder
> EHF-fakturering kommer til Jobbleder
> Vi forbereder Jobbleder for fremtidens fakturering.
> Med de nye kravene til elektronisk fakturering fra 2027 blir det stadig viktigere for håndverkere og små bedrifter å ha gode digitale arbeidsverktøy.
> Vi jobber med å gjøre EHF-fakturering til en naturlig del av Jobbleder – fra utført arbeid til ferdig faktura.
> EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder.

**Exact proposed Norwegian Bokmål wording:**

> EHF i Jobbleder
> EHF-fakturering i Jobbleder
> Se hvordan EHF-fakturering inngår i Jobbleder.
> Les om tilgjengelig funksjonalitet og vilkår på EHF-siden.

- **Reason:** Remove stale future/unavailable language only when the product launch is explicitly confirmed.
- **Proposed links:** None added. Existing links retained.
- **Search intent impact:** Current role/URL preserved; availability text must be truthful at release. Not a new ranking target.
- **Product communication impact:** Deferred until real feature availability/terms are approved. No receiving, free/unlimited EHF or automatic recurring-billing claim.
- **Legal verification requirements:** Owner must confirm launch and public availability terms; no receiving, compliance, release-date or price claim is authorized.
- **Risk / priority:** MEDIUM / P1
- **Recommended implementation phase:** Separately authorized post-launch content release; excluded from pre-launch 05B.

### EHF05-014 — POST-LAUNCH — P1 — MEDIUM

- **Public URL:** /ehf-faktura
- **Source file:** `content/ehfProduct.ts`
- **Content record identifier:** `ehfProduct.availability and faqs[q='Er EHF-fakturering tilgjengelig i Jobbleder?'].a`
- **Finding classification:** POST-LAUNCH UPDATE REQUIRED
- **Action / exact placement:** Conditional replacement of these two fields only. NOT an independently releasable patch: full future-tense landing-page review and owner-approved availability/terms section are prerequisites.

**Exact existing Norwegian wording:**

> EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder.
> Ikke ennå. Jobbleder forbereder støtte for EHF-fakturering. Funksjonaliteten er under utvikling.

**Exact proposed Norwegian Bokmål wording:**

> Se informasjonen på denne siden om tilgjengelig EHF-funksjonalitet og vilkår for bruk.
> Se oversikten på denne siden for tilgjengelig EHF-funksjonalitet og vilkår.

- **Reason:** After launch, eliminate false unavailability from visible copy and the FAQ schema; conditional copy deliberately avoids inventing entitlements.
- **Proposed links:** None added. Existing links retained.
- **Search intent impact:** Current role/URL preserved; availability text must be truthful at release. Not a new ranking target.
- **Product communication impact:** Deferred until real feature availability/terms are approved. No receiving, free/unlimited EHF or automatic recurring-billing claim.
- **Legal verification requirements:** Blocked until actual sending scope, account eligibility, pricing/limits, supported recipients and approved launch copy are known. Does not assert receiving or unlimited/free EHF.
- **Risk / priority:** MEDIUM / P1
- **Recommended implementation phase:** Separately authorized post-launch content release; excluded from pre-launch 05B.

## 11. Risk classification

| Risk | Definition applied here | Records |
| --- | --- | --- |
| LOW | Small subordinate paragraph/link addition; existing text, intent, metadata and CTA retained | 005, 006, 007, 008, 009, 010 |
| MEDIUM | Editorial summary/paragraph/CTA/instruction or product-availability modification | 001, 002, 003, 004, 012, 013, 014 |
| HIGH | Metadata change on an established acquisition article | 011 only |

All abbreviated numeric references in this report mean EHF05-xxx. Protected content would be HIGH if edited; **neither protected page has a proposed change**. There is no evidence justifying their disturbance. No HIGH change may proceed without explicit owner approval.

## 12. Recommended implementation batches for GROWTH.EHF.05B

| Batch | Purpose | Exact change IDs | Gate |
| --- | --- | --- | --- |
| A | Necessary communication clarifications | EHF05-001, EHF05-002, EHF05-003 | Owner approves each record; implement first. 001 is clarity, not a false-product diagnosis. |
| B | Contextual EHF references / closely related links | EHF05-004, EHF05-005, EHF05-006, EHF05-007, EHF05-008, EHF05-009, EHF05-010 | Separate per-ID approval; preserve original primary tasks. No site-wide linking expansion. |
| C | Optional SEO snippet improvement | EHF05-011 | Explicit HIGH-risk owner approval; can be rejected without blocking A/B. |
| D | Deferred launch-dependent updates | EHF05-012, EHF05-013, EHF05-014 | Not part of pre-launch 05B. Actual launch verification and new publication authorization required. |

No batch executed. Suggested 05B checks: lint, TypeScript, production build, diff validation; verify changed pages, exact approved copy and destinations, FAQ/Article/social fields affected by each approved record; review mobile/desktop wrapping; compare protected content and all unrelated pages byte-for-byte. Keep current metadata/H1/canonical unchanged except approved 011. Retest both current-product and campaign links without creating an account or implying EHF activation. Preserve account-registration guidance, legal sources and exception qualifications. These are future implementation acceptance checks, not results claimed for 05A.

## 13. Post-launch update backlog

**Do not implement now.** No planned date or release entitlement is known.

- **012:** Scope the absolute instruction no-sending statement to its PDF tutorial only after sending is released. Preserve manual PDF instructions for users choosing PDF. Do not invent EHF button names, setup steps, validation, error handling or recipient registration UI.
- **013:** Replace the pre-launch homepage announcement only after owner confirms availability and the destination accurately states access/terms. Do not turn the current free account CTA into a promise of free EHF.
- **014:** Update availability and its schema-linked FAQ together only within a complete, separately approved landing launch-copy package. Current status badge, future-tense intro, workflow step 05, customers/preparation text, FAQ “Når blir EHF tilgjengelig…”, media caption and current-product registration framing must all be reviewed for consistency then. The two proposed field replacements alone are **not sufficient for publication**. Precise final feature/terms/instruction copy is not fabricated here.
- EHF-A01's product section and FAQ also say “Ikke ennå”/under development. Keep these now. Their eventual launch edits need a separately authorized record with exact copy once actual product scope is known; no legal paragraphs/date conventions should be silently rewritten.
- Reassess manual delivery references across homepage/product/tutorials only where EHF functionality changes the scope. A PDF guide remains valid as a PDF guide. EHF sending alone does not justify removing Free benefits or claims about manual offer/contract sharing.
- Before future legal changes, obtain separate verification for scope/transition/exceptions if the accepted baseline is to be expanded or updated. Never reinstate the removed exemption detail from historical report text.

The three numeric deferred records are concrete conditional copy proposals. The remaining bullets are prerequisites/review triggers, not implementation-ready changes and not included in the count of 14. A future launch phase must supply actual product facts before proposing additional copy; this is the boundary of a responsible pre-launch audit.

## 14. Owner decisions required

**Four decision packages; individual IDs can be approved/rejected independently.**

1. Approve/reject Batch A records **001–003** as current communication clarifications.
2. Approve/reject Batch B records **004–010** as targeted pre-launch references and links. Approving these must not be interpreted as permission for GROWTH.EHF.07 site-wide work.
3. Explicitly approve/reject/defer **011**, the optional HIGH-risk meta description change. Recommendation: leave it deferred unless the owner wants a separately measurable snippet experiment.
4. Confirm that **012–014** remain deferred and require a fresh launch decision with verified capability/access/terms and coherent final copy before implementation. This is a deferral decision, not permission to publish availability claims.

No decision to edit protected content is requested; recommended decision is NO CHANGE. No EHF pricing, tier, receiving, launch-date, legal-exemption or redirect decision is inferred from these packages. All implementation/publication authorization remains with the owner; approval of the audit does not automatically authorize deployment.

## 15. Remaining limitations

- Repository/source-level audit, not a fresh crawl of deployed production. “47 inspected” means complete current public sitemap content and renderer inventory, not 47 browser/network acceptance runs. Source inspection verifies route generation/links, not remote status codes or indexing.
- No new Search Console data, query attribution, volume, present ranking or conversion measurements were retrieved. Cannibalization remains a hypothesis to investigate with suitable data, not an established incident.
- Current capabilities are assessed for consistency with accepted repository/product communication. No authenticated application/backend, invoice dispatch, account creation, Premium checkout or EHF feature test was performed.
- Accepted legal qualifications and earlier source-access limitations remain. No full § 1-2 verification, legal certification, professional legal review or new exemption conclusion is claimed. Official external URLs were inspected as preserved references, not freshly fetched.
- The dynamic weekly PDF download service was not exercised. No download destination or asset was changed.
- No performance/accessibility/browser regression certification or fresh lint/TypeScript/build run is claimed for this documentation-only audit. They are relevant to a later implementation; source preservation is checked directly here.
- Post-launch facts are unknown. Deferred wording is conditional and cannot be published independently of the actual launch specification and coherent page review.

## 16. Complete Git status

### Phase-entry status

HEAD `eac072da44c64a0f954f5e8edd77aefc2542477c`, branch main. **0 tracked modifications, 0 staged changes, 103 unrelated untracked files.** All three campaign releases are already in HEAD in this checkout.

```text
?? docs/phase-7e-diagnostics/browser-accessibility.json
?? docs/phase-7e-diagnostics/route-link-seo.json
?? docs/phase-7e-diagnostics/verification.json
?? docs/phase-7h-tilbud-production-verification.md
?? docs/phase-8a-diagnostics/checks.json
?? docs/phase-8a-diagnostics/inventory.json
?? docs/phase-8f-faktura-production-verification.md
?? docs/phase-9c2-review/accessibility-results.json
?? docs/phase-9c2-review/accessibility-verification.json
?? docs/phase-9c2-review/asset-inventory.json
?? docs/phase-9c2-review/baseline.json
?? docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-1024.jpg
?? docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-1440.jpg
?? docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-390.jpg
?? docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-768.jpg
?? docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-1024.jpg
?? docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-1440.jpg
?? docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-390.jpg
?? docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-768.jpg
?? docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-1024.jpg
?? docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-1440.jpg
?? docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-390.jpg
?? docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-768.jpg
?? docs/phase-9c2-review/browser-results.json
?? docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-0.jpg
?? docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-1.jpg
?? docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-2.jpg
?? docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-3.jpg
?? docs/phase-9c2-review/detail-blogg-nar-trenger-du-kontrakt-1440-0.jpg
?? docs/phase-9c2-review/detail-blogg-tilbud-vs-kontrakt-1440-0.jpg
?? docs/phase-9c2-review/detail-hva-skal-en-kontrakt-inneholde-1440-0.jpg
?? docs/phase-9c2-review/detail-hva-skal-en-kontrakt-inneholde-1440-1.jpg
?? docs/phase-9c2-review/detail-kontrakt-eksempel-1440-0.jpg
?? docs/phase-9c2-review/detail-kontrakt-eksempel-1440-1.jpg
?? docs/phase-9c2-review/detail-kontrakt-eksempel-1440-2.jpg
?? docs/phase-9c2-review/detail-kontrakt-eksempel-1440-3.jpg
?? docs/phase-9c2-review/detail-kontrakt-handverker-1440-0.jpg
?? docs/phase-9c2-review/detail-kontrakt-handverker-1440-1.jpg
?? docs/phase-9c2-review/detail-kontrakt-handverker-1440-2.jpg
?? docs/phase-9c2-review/detail-kontrakt-handverker-1440-3.jpg
?? docs/phase-9c2-review/detail-kontrakt-handverker-1440-4.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-0.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-1.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-2.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-3.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-4.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-5.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-6.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-7.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-8.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-9.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-390-0.jpg
?? docs/phase-9c2-review/fakturaprogram-gratis-1440.jpg
?? docs/phase-9c2-review/fakturaprogram-gratis-390.jpg
?? docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-1024.jpg
?? docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-1440.jpg
?? docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-390.jpg
?? docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-768.jpg
?? docs/phase-9c2-review/kontrakt-eksempel-1024.jpg
?? docs/phase-9c2-review/kontrakt-eksempel-1440.jpg
?? docs/phase-9c2-review/kontrakt-eksempel-390.jpg
?? docs/phase-9c2-review/kontrakt-eksempel-768.jpg
?? docs/phase-9c2-review/kontrakt-handverker-1024.jpg
?? docs/phase-9c2-review/kontrakt-handverker-1440.jpg
?? docs/phase-9c2-review/kontrakt-handverker-390.jpg
?? docs/phase-9c2-review/kontrakt-handverker-768.jpg
?? docs/phase-9c2-review/kontrakt-mal-1024.jpg
?? docs/phase-9c2-review/kontrakt-mal-1440.jpg
?? docs/phase-9c2-review/kontrakt-mal-390-top.jpg
?? docs/phase-9c2-review/kontrakt-mal-390.jpg
?? docs/phase-9c2-review/kontrakt-mal-768.jpg
?? docs/phase-9c2-review/navigation-results.json
?? docs/phase-9c2-review/og-hva-skal-en-kontrakt-inneholde.png
?? docs/phase-9c2-review/og-kontrakt-eksempel.png
?? docs/phase-9c2-review/og-kontrakt-handverker.png
?? docs/phase-9c2-review/og-kontrakt-mal.png
?? docs/phase-9c2-review/opengraph-results.json
?? docs/phase-9c2-review/optimization-results.json
?? docs/phase-9c2-review/owner-review-desktop.jpg
?? docs/phase-9c2-review/owner-review-mobile-invoice.jpg
?? docs/phase-9c2-review/page-verification.json
?? docs/phase-9c2-review/removed-trial-derivatives.json
?? docs/phase-9c2-review/review-blogg-fra-tilbud-til-kontrakt-og-faktura.jpg
?? docs/phase-9c2-review/review-blogg-nar-trenger-du-kontrakt.jpg
?? docs/phase-9c2-review/review-blogg-tilbud-vs-kontrakt.jpg
?? docs/phase-9c2-review/review-hva-skal-en-kontrakt-inneholde.jpg
?? docs/phase-9c2-review/review-kontrakt-eksempel.jpg
?? docs/phase-9c2-review/review-kontrakt-handverker.jpg
?? docs/phase-9c2-review/review-kontrakt-mal.jpg
?? docs/phase-9c2-review/tilbud-mal-1440.jpg
?? docs/phase-9c2-review/tilbud-mal-390.jpg
?? docs/phase-9c2-review/timeliste-mal-1440.jpg
?? docs/phase-9c2-review/timeliste-mal-390.jpg
?? docs/phase-9c2-review/verification.json
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-b2b-c732250ada84.webp
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-hero-faee5c2ab7ef.webp
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-invoice-mobile-5d4b1a2ab159.webp
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-materials-9ff1040c096a.webp
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-offer-action-e5744404ead6.webp
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-offer-c9b47a50e629.webp
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-payments-632b3a9f8bfa.webp
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-pricing-0017bd7a2216.webp
?? scripts/review-contract-pages.mjs
```

### Phase-exit status

Only the authorized report is added. **0 tracked modifications, 0 staged changes, 104 untracked files: this report + 103 pre-existing unrelated files.**

```text
?? docs/growth-ehf-05a-existing-content-audit.md
?? docs/phase-7e-diagnostics/browser-accessibility.json
?? docs/phase-7e-diagnostics/route-link-seo.json
?? docs/phase-7e-diagnostics/verification.json
?? docs/phase-7h-tilbud-production-verification.md
?? docs/phase-8a-diagnostics/checks.json
?? docs/phase-8a-diagnostics/inventory.json
?? docs/phase-8f-faktura-production-verification.md
?? docs/phase-9c2-review/accessibility-results.json
?? docs/phase-9c2-review/accessibility-verification.json
?? docs/phase-9c2-review/asset-inventory.json
?? docs/phase-9c2-review/baseline.json
?? docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-1024.jpg
?? docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-1440.jpg
?? docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-390.jpg
?? docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-768.jpg
?? docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-1024.jpg
?? docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-1440.jpg
?? docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-390.jpg
?? docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-768.jpg
?? docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-1024.jpg
?? docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-1440.jpg
?? docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-390.jpg
?? docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-768.jpg
?? docs/phase-9c2-review/browser-results.json
?? docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-0.jpg
?? docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-1.jpg
?? docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-2.jpg
?? docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-3.jpg
?? docs/phase-9c2-review/detail-blogg-nar-trenger-du-kontrakt-1440-0.jpg
?? docs/phase-9c2-review/detail-blogg-tilbud-vs-kontrakt-1440-0.jpg
?? docs/phase-9c2-review/detail-hva-skal-en-kontrakt-inneholde-1440-0.jpg
?? docs/phase-9c2-review/detail-hva-skal-en-kontrakt-inneholde-1440-1.jpg
?? docs/phase-9c2-review/detail-kontrakt-eksempel-1440-0.jpg
?? docs/phase-9c2-review/detail-kontrakt-eksempel-1440-1.jpg
?? docs/phase-9c2-review/detail-kontrakt-eksempel-1440-2.jpg
?? docs/phase-9c2-review/detail-kontrakt-eksempel-1440-3.jpg
?? docs/phase-9c2-review/detail-kontrakt-handverker-1440-0.jpg
?? docs/phase-9c2-review/detail-kontrakt-handverker-1440-1.jpg
?? docs/phase-9c2-review/detail-kontrakt-handverker-1440-2.jpg
?? docs/phase-9c2-review/detail-kontrakt-handverker-1440-3.jpg
?? docs/phase-9c2-review/detail-kontrakt-handverker-1440-4.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-0.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-1.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-2.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-3.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-4.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-5.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-6.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-7.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-8.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-1440-9.jpg
?? docs/phase-9c2-review/detail-kontrakt-mal-390-0.jpg
?? docs/phase-9c2-review/fakturaprogram-gratis-1440.jpg
?? docs/phase-9c2-review/fakturaprogram-gratis-390.jpg
?? docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-1024.jpg
?? docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-1440.jpg
?? docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-390.jpg
?? docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-768.jpg
?? docs/phase-9c2-review/kontrakt-eksempel-1024.jpg
?? docs/phase-9c2-review/kontrakt-eksempel-1440.jpg
?? docs/phase-9c2-review/kontrakt-eksempel-390.jpg
?? docs/phase-9c2-review/kontrakt-eksempel-768.jpg
?? docs/phase-9c2-review/kontrakt-handverker-1024.jpg
?? docs/phase-9c2-review/kontrakt-handverker-1440.jpg
?? docs/phase-9c2-review/kontrakt-handverker-390.jpg
?? docs/phase-9c2-review/kontrakt-handverker-768.jpg
?? docs/phase-9c2-review/kontrakt-mal-1024.jpg
?? docs/phase-9c2-review/kontrakt-mal-1440.jpg
?? docs/phase-9c2-review/kontrakt-mal-390-top.jpg
?? docs/phase-9c2-review/kontrakt-mal-390.jpg
?? docs/phase-9c2-review/kontrakt-mal-768.jpg
?? docs/phase-9c2-review/navigation-results.json
?? docs/phase-9c2-review/og-hva-skal-en-kontrakt-inneholde.png
?? docs/phase-9c2-review/og-kontrakt-eksempel.png
?? docs/phase-9c2-review/og-kontrakt-handverker.png
?? docs/phase-9c2-review/og-kontrakt-mal.png
?? docs/phase-9c2-review/opengraph-results.json
?? docs/phase-9c2-review/optimization-results.json
?? docs/phase-9c2-review/owner-review-desktop.jpg
?? docs/phase-9c2-review/owner-review-mobile-invoice.jpg
?? docs/phase-9c2-review/page-verification.json
?? docs/phase-9c2-review/removed-trial-derivatives.json
?? docs/phase-9c2-review/review-blogg-fra-tilbud-til-kontrakt-og-faktura.jpg
?? docs/phase-9c2-review/review-blogg-nar-trenger-du-kontrakt.jpg
?? docs/phase-9c2-review/review-blogg-tilbud-vs-kontrakt.jpg
?? docs/phase-9c2-review/review-hva-skal-en-kontrakt-inneholde.jpg
?? docs/phase-9c2-review/review-kontrakt-eksempel.jpg
?? docs/phase-9c2-review/review-kontrakt-handverker.jpg
?? docs/phase-9c2-review/review-kontrakt-mal.jpg
?? docs/phase-9c2-review/tilbud-mal-1440.jpg
?? docs/phase-9c2-review/tilbud-mal-390.jpg
?? docs/phase-9c2-review/timeliste-mal-1440.jpg
?? docs/phase-9c2-review/timeliste-mal-390.jpg
?? docs/phase-9c2-review/verification.json
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-b2b-c732250ada84.webp
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-hero-faee5c2ab7ef.webp
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-invoice-mobile-5d4b1a2ab159.webp
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-materials-9ff1040c096a.webp
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-offer-action-e5744404ead6.webp
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-offer-c9b47a50e629.webp
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-payments-632b3a9f8bfa.webp
?? public/images/product/kontrakt/optimized/jobbleder-contract-2-pricing-0017bd7a2216.webp
?? scripts/review-contract-pages.mjs
```

The unrelated exclusion set is every existing file listed above under docs/phase-7e-diagnostics, docs/phase-8a-diagnostics and docs/phase-9c2-review; the two Phase 7H/8F verification reports; eight historical contract WebP derivatives; scripts/review-contract-pages.mjs. None belongs to this audit report's future commit. No broad staging is suggested.

## 17. Scope preservation confirmation and verification

### Inventory validation

Recalculated 47 unique public routes (5 fixed + 18 SEO + 19 articles + 5 categories). All 12 priority URLs and the 2 protected URLs resolve to current repository records/route renderers. No missing or renamed priority route. The preserved static timesheet download exists. API, sitemap/robots endpoints, generated social images and instruction fragments are not additional public editorial pages.

### Content and source preservation

Phase-entry SHA-256 baseline covers **503 tracked/nonignored files**, including all 103 unrelated files. Final comparison **passed: all 503 baseline files are byte-identical; only this authorized report is added**. This includes all 19 articles, 18 landing records/renderers, homepage announcement, H1s, metadata, structured data, download assets, styles, dependencies, config, sources/disclaimers, navigation, footer and registration paths. HEAD is unchanged; actual final individual-file Git status exactly matches section 16.

### Git diff validation

`git diff --check` and `git diff --cached --check` **passed**, exit 0, with no tracked or staged diff. The new report is untracked and checked separately for all 17 required sections, 14 unique change-record headings, exact existing source anchors and trailing whitespace. Nothing staged, committed, pushed, deployed or deleted. No Vercel change, 05B implementation or GROWTH.EHF.07 work.

### Final acceptance assessment

All requested audit sections and 14 exact-copy change records are present. The plan preserves existing intent, accepted product safeguards and the documented legal limitations. Owner can approve/reject individual records without another exploratory pre-launch audit. Launch-dependent capabilities remain explicit gates.

**GROWTH.EHF.05A — CONTENT AUDIT COMPLETE — AWAITING OWNER DECISIONS**

