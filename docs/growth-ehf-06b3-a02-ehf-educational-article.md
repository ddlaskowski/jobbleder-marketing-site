# GROWTH.EHF.06B.3 — EHF-A02 implementation

3 December 2026 (Europe/Berlin). Repository: `C:/Users/ddlas/Code/jobbleder-site`.

**GROWTH.EHF.06B.3 — IMPLEMENTATION COMPLETE — READY FOR OWNER REVIEW**

**PUBLICATION GATE — VERIFIED** for the material factual/legal claims in this approved A02 copy. This is separate from release authorization: A02 must not be published independently. RELEASE R05 owner approval and publication-date reconciliation are still required.

## 1. Executive summary

Implemented `/blogg/hva-er-ehf-faktura` as one existing-collection article, numeric ID **20**, content ID **EHF-A02**, Faktura category, Jobbleder Organization author. Approved editorial copy/order is unchanged, with structural conversion into current blocks and four inline contextual links preserving their surrounding sentences.

Delivered **1/1** semantic comparison table, **2/2** responsive educational diagrams, **8/8** FAQs, **5/5** active editorial links and **4/4** deferred future cluster links kept inactive. All **19/19** existing article records and **18/18** SEO records remain unchanged. Public sitemap grows from **47 to 48 unique routes**, with A02 exactly once.

Final lint, TypeScript, production build, diff validation and browser/regression checks passed. General technical/legal sources and current official Jobbleder product pages were successfully retrieved. No material unsupported claim or inconsistency remains within A02's qualified wording. This does not certify all underlying legislation, statutory exemptions or backend functionality.

Phase-specific scope: **15 files** — 6 runtime files, this report and 8 useful PNG evidence files. No staging, commit, push, deployment, Vercel change, later article or product phase.

## 2. Phase-entry Git state

Branch `main`, HEAD `02d2e2e7459e5e12e540177d36f19a069b4dc601`. Index empty; no tracked modifications. **103 unrelated untracked files**, individually inventoried below, preserved.

Captured SHA-256 for **505 tracked/nonignored files** before implementation, including R04 source/reports and the unrelated material. Actual collections: 19 articles + 18 SEO pages + 5 categories + 5 fixed pages = **47** public sitemap routes, confirmed in the baseline production preview. No discrepancy from the expected baseline.

Baseline browser captures covered the seven required regression routes at 375×1000 and 1440×1000 (14 runs) before source edits. No baseline overflow, runtime exception or page-load HTTP error was observed.

### Complete phase-entry status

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

## 3. Article identity and assigned ID

| Field | Implemented value |
| --- | --- |
| contentId | EHF-A02 |
| id | 20; next unique identifier after existing maximum 19 |
| slug | hva-er-ehf-faktura |
| route | /blogg/hva-er-ehf-faktura |
| category / relatedTopic | Faktura / faktura |
| author | Jobbleder, Organization |
| createdAt | 2026-12-03, local preparation date |
| primary intent | Informational; primary EHF educational pillar |

No existing identifier was reused or renumbered. The author/date formatting follows A01 and the established YYYY-MM-DD collection convention.

**Before RELEASE R05:** reconcile createdAt with the actual publication date; do not present this preparation date as an earlier public publication date if R05 is released later. The current sitemap generator has no lastModified field, so no fabricated last-modified value was introduced.

## 4. Implemented metadata

- H1: **Hva er EHF-faktura? Slik fungerer elektronisk fakturering**
- Content SEO title: **Hva er EHF-faktura? En enkel forklaring**
- Rendered HTML title: **Hva er EHF-faktura? En enkel forklaring | Jobbleder**
- Description: **Hva er en EHF-faktura, hvordan fungerer den, og hva skiller EHF fra PDF? En enkel guide for håndverkere og små bedrifter.**
- Canonical: **https://www.jobbleder.no/blogg/hva-er-ehf-faktura**
- Summary: **Lær hva EHF-faktura er, hvordan elektroniske fakturaer sendes mellom bedrifter, og hva dette betyr for deg som håndverker eller småbedriftseier.**

The root title template supplies the brand suffix exactly once. Existing metadata/social helpers and route-specific Open Graph image convention are used without modification. No keyword-oriented paragraphs or duplicate metadata implementation.

## 5. Approved-copy verification

Authoritative inputs: the owner-supplied article attachment and 06B.3 implementation attachment. Converted Markdown headings/lists/table and final CTA into typed blocks. All approved paragraphs, headings, example values, five table rows, FAQ questions/answers and final CTA text remain in order.

A complete in-memory comparison removed only the two diagrams, source section and optional table-scroll flag and compared the remaining article data with the parsed approved attachment. **Exact equality passed.** Linked paragraphs reconstruct their original sentences exactly; neither “Les mer …” nor punctuation was removed.

At all five requested widths, browser comparisons matched every rendered article block's complete text and order against its data. Summary is the separate owner-specified summary field; the three supplied introduction paragraphs remain in the article body.

Six verified official-source references and a “Kilder og videre lesning” heading were added before the final CTA as authorized. Diagram labels/captions are supplementary educational content. No invented legal disclaimer, new legal conclusion, omitted qualification or rewritten draft sentence.

## 6. Actual word count

Using Unicode letter/number tokens, retaining compound words joined by hyphens/apostrophes/en dashes:

- **1,415 editorial words:** approved H1, body, lists, comparison cells, FAQs and final CTA; excludes Markdown syntax and the five ordered-list marker numbers.
- **1,549 visible article words:** H1 + supplied summary + implemented article content including diagram labels/steps/captions and source-link labels. Excludes byline/date/tags, navigation, related cards and the screen-reader-only table caption.

These are actual counts from the implemented data, not a target length or estimate.

## 7. Article data-model integration

New `content/ehfA02.ts` exports a typed BlogPost. `content/blogPosts.ts` imports it and adds it once at the collection front; its BlogPost import back to blogPosts is type-only and erased. APPLICATION_URL is reused from the existing site primitive for the application link; no competing URL constant or registration route.

Small backward-compatible extensions:

1. `linkedParagraph`: text fragments with optional href, enabling exact inline anchors while retaining surrounding approved sentences.
2. `processDiagram`: typed label, caption and one or more ordered flows. Shared renderer dispatches by block type, not A02 ID.
3. Optional `table.scrollable`: opt-in keyboard-accessible horizontal region/minimum table width, unused by existing tables.

The existing renderer gains only those branches/optional table attributes. Existing paragraph/list/steps/heading/table/CTA/link/FAQ handling remains. No article migration, general-purpose diagram framework, routing change or new dependency.

The isolated ProcessDiagram component uses semantic figure/figcaption and ordered lists; its CSS is scoped. New inline-link/table CSS selectors do not change existing class rules.

## 8. Comparison table

One semantic table, three scope=col headers, five scope=row headers and all five approved data rows. Existing caption/scope rendering is reused. No cells shortened.

At narrow widths a **560px minimum table width** preserves readable words, with scrolling contained in its labeled, focusable region. Keyboard Right Arrow moved scrollLeft at 320px. Page-level width stayed within the viewport at all five widths. Existing A01 table has no opt-in flag and retains its prior rendering.

[Narrow-width table evidence](growth-ehf-06b3-a02-evidence/comparison-table-320.png). This shows the scroll viewport at its initial left position, not a claim that all three columns fit simultaneously at 320px.

## 9. A02-V01 — EHF versus PDF

Placed immediately after the comparison table and before its two concluding paragraphs. Desktop uses two equal process columns; narrow screens stack them in logical order.

PDF: Avsender → PDF-dokument → E-post → Mottaker → Registrering eller dokumenttolking.

EHF: Avsender → Strukturerte fakturadata → Peppol → Mottakerens økonomisystem → Elektronisk behandling.

Caption preserved exactly:

> Forenklet eksempel på hvordan en PDF-faktura og en EHF-faktura kan overføres og behandles.

Label identifies a general illustration. The PDF flow includes document interpretation; the EHF flow says electronic treatment, not guaranteed automatic approval/payment. No application branding, fake UI, delivery confirmation or interaction.

[Mobile](growth-ehf-06b3-a02-evidence/A02-V01-375.png) · [Desktop](growth-ehf-06b3-a02-evidence/A02-V01-1440.png).

## 10. A02-V02 — Work to invoice

Placed immediately after “Det viktigste er at fakturagrunnlaget er riktig, uavhengig av hvilket format fakturaen skal sendes i.”

Kunde og prosjekt → Utført arbeid → Timer og materialer → Fakturagrunnlag → Faktura → Elektronisk fakturering.

The final stage has a blue accent/background. The adjacent, permanently visible caption states:

> Eksempel på en generell arbeidsflyt fra utført arbeid til elektronisk fakturering. EHF-fakturering er under utvikling i Jobbleder.

This is a general example, not an enabled Jobbleder feature or mandatory app workflow. No fake controls or animation; the ordered list provides a readable sequential order.

[Mobile](growth-ehf-06b3-a02-evidence/A02-V02-375.png) · [Desktop](growth-ehf-06b3-a02-evidence/A02-V02-1440.png).

## 11. FAQ implementation

All **8/8** supplied questions are H3 headings beneath the existing article-style H2 FAQ section; answers are ordinary paragraphs, including both paragraphs of the attachments answer. No accordion was introduced, so no expanded/collapsed interaction applies.

Topics: abbreviation, EHF versus electronic invoice generally, PDF distinction, XML/email, scope/exceptions, attachments, payment/acceptance, current Jobbleder availability. Exact data/rendered text and heading hierarchy passed at all widths. No FAQPage schema or rich-result eligibility claim.

## 12. Five active editorial links

| Exact linked text | Destination | Placement/result |
| --- | --- | --- |
| de nye kravene til elektronisk fakturering fra 2027 | /blogg/nye-krav-til-e-fakturering-2027 | Within supplied sentence after 2027 subsection; one instance |
| fra timeliste til faktura | /blogg/timeliste-og-faktura | Within supplied sentence after practical example; one instance |
| EHF-fakturering i Jobbleder | /ehf-faktura | Within product-preparation sentence; one instance |
| dagens fakturaprogram gratis | /fakturaprogram-gratis | Within current-product sentence; one instance |
| Prøv Jobbleder gratis | https://app.jobbleder.no/ | Final existing-style article application button; one instance |

Four local destinations returned HTTP 200 in the final production preview. The application href is from APPLICATION_URL. Its existing external-article-link convention remains target=_blank and rel=noreferrer; no new registration flow or activation behavior. Href/keyboard focus were checked; no application session, registration or invoice operation was opened. Six additional links are clearly separated official references, not extra cluster/promotional links.

## 13. Four deferred cluster links

| Reserved future anchor | Reserved future URL | Result |
| --- | --- | --- |
| hvordan Peppol fungerer | /blogg/hva-er-peppol | Not linked |
| forskjellen mellom EHF og PDF | /blogg/ehf-eller-pdf-faktura | Not linked |
| EHF-faktura for ENK og AS | /blogg/ehf-faktura-enk-og-as | Not linked |
| hvordan du sender en EHF-faktura | /blogg/hvordan-sende-ehf-faktura | Not linked |

All four hrefs are absent from A02's rendered editorial links at every width. No placeholder, disabled anchor, redirect or additional article. No existing article was edited to add an inbound link.

## 14. Official-source retrieval results

Accessed 3 December 2026. A search result alone was not counted as direct verification. Successful retrieval means actual official page content was read.

| Ref | Official page / URL | Actual result / date |
| --- | --- | --- |
| S1 | [DFØ – Elektronisk handelsformat (EHF)](https://www.anskaffelser.no/kategorispesifikk-veiledning/fagsystemer-digitale-anskaffelser/elektronisk-handelsformat-ehf) | Retrieved and inspected; Updated 13 August 2026. |
| S2 | [OpenPeppol – Peppol Interoperability Framework](https://peppol.org/learn-more/peppol-interoperability-framework/) | Retrieved and inspected; No publication/update date visible. |
| S3 | [OpenPeppol – Norway](https://peppol.org/learn-more/country-profiles/norway/) | Retrieved and inspected; Page last updated 16 March 2026. |
| S4 | [OpenPeppol – Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/) | Retrieved and inspected; Version 3.0.22; index titled May 2026 Release; no additional date invented. |
| S5 | [OpenPeppol – BIS Invoice Response](https://docs.peppol.eu/poacc/upgrade-3/profiles/63-invoiceresponse/) | Retrieved and inspected; BIS Invoice Response 3.2; no publication date visible. |
| S6 | [Skatteetaten – Krav til å utstede elektronisk faktura fra 1. januar 2027 – spørsmål og svar](https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/krav-til-a-utstede-elektronisk-faktura-fra-1.-januar-2027--sporsmal-og-svar/) | Retrieved and inspected; Published and issued 1 December 2026. |
| S7 | [Jobbleder: current free invoice product](https://www.jobbleder.no/fakturaprogram-gratis) | HTTP 200 and relevant body passages inspected with Node system certificate store; no page update date visible. |
| S8 | [Jobbleder: EHF product page](https://www.jobbleder.no/ehf-faktura) | HTTP 200; current work/document features and EHF-unavailable note inspected. |
| S9 | [Jobbleder: instructions](https://www.jobbleder.no/instruksjoner) | HTTP 200; manual invoice-delivery instruction inspected. |
| S10 | [Skatteetaten: regulatory statement](https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/forskrifter-til-lovendringer-om-digital-bokforing-og-e-fakturering/) | Retrieved via S6's direct official link; published/issued 30 September 2026; format/transition context inspected. |

The reported 1 December Q&A title/date/URL were initially unverified. Direct open failed initially, but subsequent search discovery followed by **successful direct open of the exact official page** resolved that access issue. Its email and invoice-content sections were inspected, not inferred from a research summary.

Candidate `https://www.anskaffelser.no/verktoy/veiledere/aksesspunkt` remains **ACCESS BLOCKED/UNVERIFIED at that URL**. Relevant architecture/transport claims were verified through S1/S2/S5 instead. `https://docs.peppol.eu/` root initially failed; the Billing 3.0 index, detailed BIS and Invoice Response pages were successfully retrieved. A root failure is not reported as failure of those detailed documents.

The web tool and ordinary Node fetch initially failed on Jobbleder pages. Node `--use-system-ca` resolved access; relevant page content, not just status codes, was inspected for S7–S9. No claim is made that these earlier failures were broken public links.

S1–S6 are linked in A02's source section. S7/S8 are already its approved editorial product links; S9/S10 support verification here without adding unapproved editorial link instances.

## 15. Claim-level verification matrix

| Material claim/group | Supporting inspected passage/section | Assessment |
| --- | --- | --- |
| EHF name, standardized business documents, invoices/credit notes | S1 “Hva er EHF?”; S4 introduction and invoice/credit-note syntax | Supported. |
| Structured data, XML, invoice fields and references | S4 §§6, 11, 14–15 and UBL Invoice syntax tree | Supported; fields are illustrative, not a complete legal checklist. |
| EHF format versus Peppol exchange framework | S1 system communication section; S2 architectural framework | Supported; distinction kept. |
| Common system-to-system sending/recipient identification and validation sequence | S1 addressing/access-point explanation; S4 §15 validation | Supported general example; not a promise about current Jobbleder UI. |
| Technical receipt is not business acceptance/payment | S5 §§2.1.1–2.2 separates transport acknowledgements and business decisions | Supported. |
| PDF/document interpretation versus structured data | S6 email/definition section; S10 approved formats/transition | Supported distinction. A PDF rendering is representational, not the structured payload; no universal system UI promise. |
| XML attached to email is not by itself compliant system-to-system delivery | S6 email section | Supported directly. |
| Supporting attachments can accompany invoices | S4 §7.2.10 binary objects/attachments and supporting-document rules | Supported with the supplied system/format qualification. |
| Required invoice information must be in the electronic invoice itself | S6 PDF-supplement section | Supported directly; attachments do not substitute for mandatory data. |
| Public/private use and historic public-sector adoption | S1 usage discussion; S3 national context | Supported; historic adoption only, no newly inferred universal mandate. |
| Reform scope depends on parties/transaction, transition/exceptions; EHF not the only format | S6 introduction; S10 approved-format/transition sections | Supported at the draft's qualified general level. |
| Potential processing benefits; no guaranteed approval/payment or error-free original data | S4 §§2, 4–5, 15; S5 business-response distinction | Supported as possible benefits, not guarantees. |
| Tradesperson example/32 hours/workflow | Explicit hypothetical example, with factual exchange mechanics supported above | Illustrative values, not asserted case-study results or app evidence. |
| Current customers/projects/work records/documents | S8 current-feature sections, consistent with accepted repository baseline | Supported product communication; not an authenticated backend acceptance test. |
| Free unlimited creation/PDF watermark/manual delivery | S7 benefits/FAQ and S9 invoice-creation instruction | Supported current product wording. No EHF entitlement inference. |
| EHF remains under development/unavailable | S8 hero/preparation/FAQ and accepted owner baseline | Supported current availability communication. |

No source quotation has been fabricated. Passage references identify the inspected supporting sections; the matrix uses paraphrases rather than reproducing source text.

## 16. Unverified claims and publication blockers

No material A02 claim remains unsupported after the successful official retrievals above. No mismatch requiring a draft rewrite was identified.

Remaining limits are expressly outside that narrow conclusion:
- Full consolidated statutory text and complete § 1-2 exception eligibility have not been verified. A02 makes no numeric threshold or detailed eligibility claim; previous limitations are not erased.
- This is not legal-professional certification or verification of every transaction-specific rule.
- Current product statements are verified against official published product communication and the accepted repository baseline, not live invoice/registration/Premium/backend operations.
- The inaccessible candidate access-point URL is not used as authority or linked as a verified source.

**Release gates still required:** owner acceptance, RELEASE R05 authorization and reconciliation of the preparation/publication date. A02 is not authorized for independent publication. These release conditions do not turn the supported narrow factual/legal source gate into deployment approval.

## 17. Product communication safeguards

The article distinguishes a general EHF-capable system from current Jobbleder. Current free unlimited creation, PDF watermark and manual delivery wording is preserved. The product section, FAQ and V02 caption expressly say EHF is under development; no simulated available EHF interface.

No sending/receiving activation, price, future Premium rule, launch date, access-point certification, automatic legal compliance, guaranteed acceptance/payment or full accounting-system claim. Backend, application, registration, checkout and payments are untouched.

## 18. SEO and structured data

Existing generateMetadata, siteUrl/social helper and root title-template mechanisms supply canonical, Open Graph and Twitter fields. Browser verified the exact H1/title/description/canonical at all widths. One Article object uses approved headline, summary, Organization author and preparation date; root Organization/WebSite remain.

Existing blog breadcrumbs are semantic HTML navigation, with no BreadcrumbList JSON-LD support in this renderer. No new BreadcrumbList or FAQPage object was fabricated. Article FAQ rich-result eligibility is not claimed.

The existing generated article Open Graph PNG returned HTTP 200, image/png, 1200×630 and was visually inspected. It shows A02's H1, category and summary; no unrelated screenshot or image-generation pipeline. Existing articles/landing metadata and schemas compare equal to baseline.

## 19. Sitemap and route inventory

Before: **47 unique public routes**, 19 articles, 18 landings, 5 categories, 5 fixed pages.

After: **48 unique public routes**, **20 articles**, **18 unchanged landings**, 5 categories, 5 fixed pages. All original sitemap URLs remain. New canonical appears **exactly once**.

Blog and Faktura category listings include A02 and its exact summary. Existing algorithms may now select A02 in related-article cards, especially Faktura articles; that is expected discovery, not an inbound editorial edit. Related-card order/excerpts and listing length can change; no claim that all generated HTML is byte-identical.

No other public URL, redirect, metadata helper or sitemap rule changed. Sitemap emits no lastModified field; reconcile publication date before R05 if later than preparation.

## 20. Responsive browser verification

New article: **320×1000, 375×1000, 768×1000, 1024×1000 and 1440×1000**, all PASS. Checks cover exact complete block text/order, heading hierarchy, lists, five-row/three-column table, both diagrams/captions, eight FAQ entries, five editorial links/future-link absence, final CTA, metadata, Article schema and no page-level overflow, clipped diagram labels or browser/load errors.

A final combined run covered **21 page/viewport combinations**: 5 A02 + 14 protected/regression + 2 listings, with no failures. Follow-up five-width runs stabilized evidence capture and confirmed the keyboard-scroll behavior without further runtime edits. Whole-article mobile/desktop captures and diagram/table close-ups were visually reviewed. Layout remains the established blog style.

Retained evidence:
- [A02-V01-1440.png](growth-ehf-06b3-a02-evidence/A02-V01-1440.png)
- [A02-V01-375.png](growth-ehf-06b3-a02-evidence/A02-V01-375.png)
- [A02-V02-1440.png](growth-ehf-06b3-a02-evidence/A02-V02-1440.png)
- [A02-V02-375.png](growth-ehf-06b3-a02-evidence/A02-V02-375.png)
- [article-1440.png](growth-ehf-06b3-a02-evidence/article-1440.png)
- [article-375.png](growth-ehf-06b3-a02-evidence/article-375.png)
- [comparison-table-320.png](growth-ehf-06b3-a02-evidence/comparison-table-320.png)
- [opengraph.png](growth-ehf-06b3-a02-evidence/opengraph.png)

Eight PNGs only: complete mobile/desktop article, one narrow table viewport, two diagrams at mobile/desktop, and the generated OG image. Full-length evidence uses expanded capture heights at the same widths; acceptance checks themselves used 1000px-high viewports. This avoids tall-capture/clipping artifacts without modifying runtime content. Temporary harness/JSON were removed.

## 21. Accessibility verification

One H1; H2/H3 hierarchy preserved. Figure labels/captions and sequential ordered lists communicate diagram content without relying on arrows or color; decorative arrows are aria-hidden. Final-stage caption explicitly provides the unavailable-feature qualification.

All **25** editorial-link keyboard checks (5×5 widths) reached the intended label via Tab, with :focus-visible. Inline links use the scoped 3px solid outline; final existing-style external CTA retains the browser's visible native auto outline. No assertion of a new shared CTA focus treatment.

The table has labeled region semantics, tabindex=0, visible outline and working native horizontal keyboard scrolling at 320px. All header/row scope associations are present. FAQs are always readable headings/paragraphs; no accordion state.

This is focused browser/keyboard review, not a full assistive-technology or WCAG certification. The application destination was not opened or operated.

## 22. Regression and protected-content verification

Required mobile/desktop regression routes: /, /ehf-faktura, EHF-A01, protected timesheet article, /timeliste-mal, /fakturaprogram-gratis and /blogg/timeliste-og-faktura. All 14 comparisons passed for own editorial text/headings, metadata/social fields, JSON-LD, CTA/link destinations, media sources/alt/dimensions and no viewport overflow/runtime errors.

The renderer's only previously supported block affected is the table's opt-in wrapper. Existing A01 table data/default markup were compared at both widths. Existing paragraph/list/steps/CTA/link/note and timelist/product-example dispatch remain unchanged; the regression pages include those rendered types. No existing FAQ behavior changed.

SHA-256 inventory and record comparisons confirm:
- **19/19** pre-existing article records unchanged, including protected id=9, A01 and all R04 edits.
- **18/18** SEO landing records unchanged.
- Existing instructions, homepage announcement, navigation/footer, metadata helpers, media, dependencies/config and both PDF download destinations unchanged.
- Static PDF asset byte-identical; external weekly generator URL preserved, service not invoked.
- Only the three listed existing runtime files differ. All **502 other phase-entry files** remain byte-identical, including the 103 unrelated files.

Expected automatic related/listing changes are excluded from own-article equality comparisons; existing content was not altered to suppress them.

## 23. Test commands and actual results

### ESLint

`npm.cmd run lint` — **PASS, exit 0** on final runtime source. Temporary CommonJS harness absent during lint; no suppression/config change.

### TypeScript

`node_modules/.bin/tsc.cmd --noEmit --incremental false` — **PASS, exit 0**.

### Production build

`npm.cmd run build` — **PASS, exit 0**, after the final table change. A02 appears in static-generation output; 58 generated entries include non-editorial infrastructure and are not the public sitemap count.

### Git diff validation

`git diff --check`, `git diff --cached --check` — **PASS, exit 0**. Complete shared-renderer/type/CSS diff reviewed; no existing article object was rewritten.

### Local production and source checks

Headless Chrome/local next start at 127.0.0.1:3100: 14 baseline, final 21 combined checks, plus focused evidence/keyboard reruns. Final article text, metadata, table, diagrams, FAQ and link checks passed. Four local editorial destinations and OG endpoint HTTP 200. No live app action.

Handshake/footprint requests were fulfilled synthetically with 204 by the QA harness to avoid analytics test visits; this does not test analytics delivery. Owned Chrome/server stopped after runs. Public source retrieval used read-only requests without executing tracking scripts.

## 24. Existing warnings and intermediate failures

- Existing Node DEP0205 module.register deprecation notices were non-failing.
- Git LF→CRLF normalization notices remain; no diff whitespace failure.
- An initial narrow table compressed words excessively. Opt-in minimum width/scrolling improved readability; an intermediate utility-class discovery issue caused page overflow, which was corrected by explicit scoped containment and retaining a literal existing Tailwind class. Final overflow/keyboard checks pass.
- A harness initially treated the visible native 1px auto CTA focus ring as a failure because it required a 2px custom ring. Corrected to verify actual visible focus; no unrelated CTA redesign.
- Added table tab stop was included in keyboard traversal. Native raw-key dispatch verified actual table scrolling.
- Initial element/tall screenshots were clipped or had compositing artifacts. Replaced them with reviewed expanded-viewport captures; erroneous versions were overwritten, not retained.
- One read-only verification command exceeded a Windows launch-length limit when embedding a whole hash inventory; rerun with only relevant record hashes succeeded. No source mutation resulted.
- Source access failures and successful follow-ups are recorded in section 14; no failed retrieval was relabeled as a success.

## 25. Complete final Git status

HEAD unchanged, index empty. Three unstaged tracked modifications; **115 untracked files** = 103 unrelated + 3 new runtime + this report + 8 evidence PNGs.

```text
 M app/blogg/[slug]/page.tsx
 M components/blog/blogProductExample.module.css
 M content/blogPosts.ts
?? components/blog/ProcessDiagram.tsx
?? components/blog/processDiagram.module.css
?? content/ehfA02.ts
?? docs/growth-ehf-06b3-a02-ehf-educational-article.md
?? docs/growth-ehf-06b3-a02-evidence/A02-V01-1440.png
?? docs/growth-ehf-06b3-a02-evidence/A02-V01-375.png
?? docs/growth-ehf-06b3-a02-evidence/A02-V02-1440.png
?? docs/growth-ehf-06b3-a02-evidence/A02-V02-375.png
?? docs/growth-ehf-06b3-a02-evidence/article-1440.png
?? docs/growth-ehf-06b3-a02-evidence/article-375.png
?? docs/growth-ehf-06b3-a02-evidence/comparison-table-320.png
?? docs/growth-ehf-06b3-a02-evidence/opengraph.png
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

The entry status is in section 2. No pre-existing modified file was overwritten; no unrelated file was deleted or staged.

## 26. Exact phase-specific file manifest

**15 files**, distinct from any future combined R05 manifest.

### Runtime — 6 files

| Path | Status / role |
| --- | --- |
| content/blogPosts.ts | Modified: typed additive blocks, optional scroll flag, one A02 collection entry |
| content/ehfA02.ts | New: approved content/metadata, four inline links, final CTA, two diagrams, six official references |
| app/blogg/[slug]/page.tsx | Modified: additive block dispatch and opt-in table region |
| components/blog/ProcessDiagram.tsx | New: isolated semantic process figure |
| components/blog/processDiagram.module.css | New: scoped responsive diagram layout |
| components/blog/blogProductExample.module.css | Modified: scoped inline-link and opt-in table styles |

### Documentation/evidence — 9 files

This report plus the eight PNG paths listed in section 20. They are outside public/ and are not runtime assets.

Exclude all 103 unrelated pre-existing diagnostics/review files, historical contract derivatives, old Phase 7H/8F reports and scripts/review-contract-pages.mjs. Exact paths appear in both statuses. No temporary QA script/JSON, environment/cache/build file, deployment config or dependency belongs to this phase.

No staging, commit, push, deployment, Vercel edit, independent A02 publication or A03–A06/later-phase implementation occurred.

## 27. Remaining limitations

Source verification covers A02's material qualified claims using the actual inspected official pages. It does not reverify the entire regulatory baseline or complete statutory exception conditions, and it does not amend A01/EHF landing/R04/backend requirements.

Product statements are checked against official published communication and the accepted baseline; authenticated application operations, real EHF transmission/receiving, Premium payment and account creation were not tested. External weekly PDF service was not invoked.

Production indexing/edge behavior, comprehensive performance testing and full assistive-technology certification are outside local acceptance. The visible author/preparation date must be checked again when R05 is actually authorized and published.

## 28. Final implementation acceptance assessment

All local implementation criteria pass: exact approved copy, metadata/canonical, table **1/1**, diagrams **2/2**, FAQs **8/8**, active editorial links **5/5**, deferred cluster connections inactive **4/4**, original articles preserved **19/19**, original landings preserved **18/18**, sitemap **48 unique routes**, required technical/browser/regression checks PASS.

**GROWTH.EHF.06B.3 — IMPLEMENTATION COMPLETE — READY FOR OWNER REVIEW**

## 29. Separate publication-readiness assessment

**PUBLICATION GATE — VERIFIED** for this A02 draft's material factual/legal claims, supported by successfully retrieved official sources and current official product communication. No claim of complete statutory/legal-professional certification.

**Publication remains unauthorized.** Await owner acceptance and RELEASE R05 approval; reconcile the publication date with that actual release. Do not publish A02 independently, stage/commit/push/deploy, or begin subsequent articles/phases.
