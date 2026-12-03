# GROWTH.EHF.05B — Existing content implementation

3 December 2026 (Europe/Berlin). Repository: `C:/Users/ddlas/Code/jobbleder-site`. Branch `main`; phase-entry and final HEAD `eac072da44c64a0f954f5e8edd77aefc2542477c`.

**GROWTH.EHF.05B — COMPLETE — READY FOR OWNER REVIEW**

## 1. Executive summary

Implemented **10/10** approved records across **9/9** directly targeted public pages, including the mandatory additive revision to EHF05-004. Added **8/8** contextual editorial links. Preserved **4/4** deferred records and **2/2** protected timesheet pages. The sitemap still contains the same **47 public routes**.

Only the five authorized runtime source files changed. The original accepted 05A audit remains byte-identical. This separate implementation report is the only file created by 05B; the expected **RELEASE R04 candidate is seven files** (five sources plus the existing untracked audit and this report).

Final ESLint, TypeScript, production build and Git diff checks passed. Production-preview checks passed for 45 target page/viewport combinations, 10 protected/campaign regression combinations and 2 listing pages: **57 final browser runs, 879 assertions and 40 keyboard-focus checks**. No runtime exceptions, load HTTP errors or horizontal overflow were observed in these runs. No publication or EHF availability is implied.

## 2. Final owner decision matrix

The supplied 05B authorization supersedes the original audit recommendations only where stated. The audit was preserved as historical evidence.

| Change ID | Owner decision | Implementation/result |
| --- | --- | --- |
| EHF05-001 | APPROVED | Implemented and verified |
| EHF05-002 | APPROVED | Implemented and verified |
| EHF05-003 | APPROVED | Implemented and verified |
| EHF05-004 | APPROVED WITH REVISION | Added owner-revised paragraph; original benefit paragraph retained |
| EHF05-005 | APPROVED | Implemented and verified |
| EHF05-006 | APPROVED | Implemented and verified |
| EHF05-007 | APPROVED | Implemented and verified |
| EHF05-008 | APPROVED | Implemented and verified |
| EHF05-009 | APPROVED | Implemented and verified |
| EHF05-010 | APPROVED | Implemented and verified |
| EHF05-011 | DEFERRED | Unchanged; GROWTH.INVOICE.01 — Invoice SEO Cluster Optimization |
| EHF05-012 | DEFERRED | Unchanged; GROWTH.EHF.10 — Product Launch |
| EHF05-013 | DEFERRED | Unchanged; GROWTH.EHF.10 — Product Launch |
| EHF05-014 | DEFERRED | Unchanged; GROWTH.EHF.10 — Product Launch |

## 3. Batch A implementation and checkpoint

Applied 001–003 first. Exact current source wording matched the audit, so no source-selector discrepancy required stopping a record.

Before Batch B, the production-preview checkpoint passed at 375×1000 for:
- /blogg/hvordan-lage-gratis-faktura: approved summary visible and Article.description updated.
- /blogg/nar-sende-faktura: approved CTA visible; registration link retained.
- /instruksjoner#opprett-faktura: expanded current instruction shows approved step text, not a bypassed content record.
- /blogg and /blogg/kategori/faktura: updated id=8 card excerpt.

All three exact-copy checks passed. Reversing only those three edits in memory reproduced every original article and instruction record hash. At this checkpoint the source diff was only three text replacements in two authorized files (3 added/3 removed lines); `git diff --check` passed. No Batch B record was applied until this checkpoint passed.

The first checkpoint harness compared complete listing-anchor labels and initially flagged the intentionally changed summary inside those anchors. Its comparison was corrected to allow only the approved excerpt substitution; destinations/order and all other labels remained preserved. The passing checkpoint is the corrected result, not an ignored failure.

## 4. Batch B implementation and checkpoint

Applied 004–010 individually using approved wording, source selectors and placements. All seven exact-copy and DOM-placement checks passed at all five required widths. All eight link labels/hrefs appear once at their specified editorial locations. Existing link order and primary conversion links remain intact after excluding only the eight additions and accounting for the shared excerpt update.

No new page, FAQ, navigation entry, footer link, new CTA button, card, warning banner or component system was introduced. The product pages retain existing current-product purposes; editorial bridges remain subordinate paragraphs/text links.

Visual review found adjacent inline links on the requirements page and a new blog link abutting an existing registration button on desktop. Those were corrected within the authorized files: a simple block wrapper gives the new requirements link its own line, and the four new article text links use the renderer's existing `standalone: true` option. No shared renderer, CSS or existing link was changed. Final lint, type check, build and browser checks were rerun after these narrow layout corrections.

## 5. Exact implemented Norwegian copy

All text below is implemented verbatim. Existing text named as a placement anchor in the audit remains unchanged except the explicit replacements 001–003.

### EHF05-001

Source: `content/blogPosts.ts`. Public URL: `/blogg/hvordan-lage-gratis-faktura`.

Replaced only blogPosts[id=8].summary. Article introduction, listing cards and Article.description consume it.

> Lær hvordan du kan lage en profesjonell faktura gratis på nett, uten å installere et program. Du kan laste ned den ferdige fakturaen som PDF.

### EHF05-002

Source: `content/blogPosts.ts`. Public URL: `/blogg/nar-sende-faktura`.

Replaced only blogPosts[id=14]'s CTA callout text. Existing Start gratis label/href retained.

> Vil du lage faktura raskere og få bedre oversikt? Prøv Jobbleder gratis.

### EHF05-003

Source: `content/instructionGuides.ts`. Public URL: `/instruksjoner#opprett-faktura`.

Replaced only instructionGuides['opprett-faktura'].parts[0].steps[2].text. Heading, fragment, media/caption and no-sending note retained.

> Velg Lagre for å lagre dokumentet, eller Generer når du vil lage PDF. Last ned filen og send den selv til kunden når PDF er et egnet fakturaformat. Kontroller hvilke krav som gjelder for kunden og salget.

### EHF05-004

Source: `components/product/invoice/InvoiceShowcase.tsx`. Public URL: `/fakturaprogram-gratis`.

ADDED a separate paragraph immediately after the original PDF product-benefit paragraph, which remains verbatim. Added two contextual links after the existing requirements link in the existing inlineLinks group. This implements the owner's revision, not the original replacement proposal.

> En vanlig PDF er ikke det samme som en strukturert elektronisk faktura. Vi jobber med å gjøre EHF-fakturering til en naturlig del av Jobbleder. Funksjonaliteten er under utvikling og er foreløpig ikke tilgjengelig.

### EHF05-005

Source: `components/product/invoice/InvoiceRequirementsPage.tsx`. Public URL: `/faktura-krav`.

Added paragraph after the existing timing/documentation note in #betingede-krav, then its text link on its own line. Existing Skatteetaten link follows; checklist/sections order unchanged.

> Krav til opplysningene i fakturaen må skilles fra krav til fakturaformatet. Fra 1. januar 2027 innføres nye krav til elektronisk fakturering mellom bokføringspliktige virksomheter, med overgangsregler og unntak. En vanlig PDF er ikke en strukturert elektronisk faktura.

### EHF05-006

Source: `components/product/invoice/InvoiceGuidePage.tsx`. Public URL: `/lage-faktura`.

Added paragraph and text link after the existing manual-download/send paragraph in step 5 of #generer-og-del. Original paragraph retained.

> PDF kan brukes i situasjoner der det ikke gjelder krav om strukturert elektronisk fakturering, forutsatt at øvrige fakturakrav er oppfylt. Kontroller hvilke krav som gjelder for kunden før du velger fakturaformat.

### EHF05-007

Source: `content/blogPosts.ts`. Public URL: `/blogg/gratis-fakturaprogram-handverkere`.

Added paragraph after the four-item benefits list and before «Hvorfor velge en nettbasert løsning?», followed by its text link. Existing introduction/list/product CTA retained.

> I dagens Jobbleder kan du opprette et ubegrenset antall fakturaer gratis og laste dem ned som PDF med Jobbleder-vannmerke. Du sender filen selv til kunden. EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder.

### EHF05-008

Source: `content/blogPosts.ts`. Public URL: `/blogg/innhold-i-faktura`.

Added paragraph and text link immediately after the final manual-PDF product paragraph, before «Opprett faktura gratis».

> Opplysningene i fakturaen og formatet den sendes i er to forskjellige spørsmål. En vanlig PDF er ikke en strukturert elektronisk faktura. De nye kravene til elektronisk fakturering har overgangsregler og unntak.

### EHF05-009

Source: `content/blogPosts.ts`. Public URL: `/blogg/hvordan-lage-gratis-faktura`.

Added paragraph and text link after the retained delivery note, before the existing CTA.

> PDF kan fortsatt brukes når det ikke gjelder krav om strukturert elektronisk fakturering, forutsatt at øvrige fakturakrav er oppfylt. EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder.

### EHF05-010

Source: `content/blogPosts.ts`. Public URL: `/blogg/timeliste-og-faktura`.

Added paragraph and text link after the Free/Premium paragraph AND its two existing product links at the end of article id=12; all five current workflow steps retained.

> Et kontrollert fakturagrunnlag er nyttig uansett hvilket format fakturaen skal sendes i. Jobbleder forbereder støtte for EHF-fakturering. Funksjonaliteten er under utvikling og er foreløpig ikke tilgjengelig.

## 6. Revised EHF05-004 confirmation

The original product-benefit paragraph remains verbatim:

> Samle opplysningene i en faktura og last ned dokumentet som PDF. Du fyller inn detaljene, og kan kontrollere innholdet før du oppretter fakturaen.

It is immediately followed by the separate owner-approved paragraph in section 5. The original audit's alternative paragraph beginning “Dagens Jobbleder lar deg …” was **not implemented**. Existing invoice-fields list, watermark/Premium note, example link, requirements link, product H1 and free/unlimited benefits remain.

The two new links follow “Les om fakturakrav” inside the existing wrapping text-link group. No banner/button/visual redesign or new dependency.

## 7. Inventory of eight new contextual links

| Record | Source URL | Exact anchor | Destination | Result |
| --- | --- | --- | --- | --- |
| EHF05-004 | /fakturaprogram-gratis | Les om fakturaformat og de nye kravene | /blogg/nye-krav-til-e-fakturering-2027 | Exactly once at approved placement; keyboard/focus PASS |
| EHF05-004 | /fakturaprogram-gratis | Se hva vi forbereder innen EHF | /ehf-faktura | Exactly once at approved placement; keyboard/focus PASS |
| EHF05-005 | /faktura-krav | Les om elektronisk fakturering, overgangsregler og unntak | /blogg/nye-krav-til-e-fakturering-2027 | Exactly once at approved placement; keyboard/focus PASS |
| EHF05-006 | /lage-faktura | Se når PDF og elektronisk faktura er aktuelle | /blogg/nye-krav-til-e-fakturering-2027 | Exactly once at approved placement; keyboard/focus PASS |
| EHF05-007 | /blogg/gratis-fakturaprogram-handverkere | Les om EHF-støtten vi forbereder | /ehf-faktura | Exactly once at approved placement; keyboard/focus PASS |
| EHF05-008 | /blogg/innhold-i-faktura | Les om de nye kravene til elektronisk fakturering | /blogg/nye-krav-til-e-fakturering-2027 | Exactly once at approved placement; keyboard/focus PASS |
| EHF05-009 | /blogg/hvordan-lage-gratis-faktura | Undersøk hvilke fakturakrav som gjelder fra 2027 | /blogg/nye-krav-til-e-fakturering-2027 | Exactly once at approved placement; keyboard/focus PASS |
| EHF05-010 | /blogg/timeliste-og-faktura | Se hvordan EHF er planlagt inn i arbeidsflyten | /ehf-faktura | Exactly once at approved placement; keyboard/focus PASS |

All eight link instances resolve to the two intended existing local destinations. Both returned HTTP 200 on the final production preview. Their route/canonical identity was also compared with baseline. Existing related cards can already link these destinations; “once” refers to each approved new label/location, not a blanket ban on existing related links.

## 8. Directly affected public-page inventory

All nine pages rendered successfully at **320, 375, 768, 1024 and 1440px**, height 1000px. Their existing H1, HTML title, meta description, canonical, primary application CTA labels/hrefs and structured-data objects were compared with baseline. Only Article.description for id=8 is an authorized schema change.

| Public page | Approved records | Main purpose retained | Result |
| --- | --- | --- | --- |
| /fakturaprogram-gratis | 004 revised | Current free/unlimited PDF invoice product | PASS |
| /faktura-krav | 005 | General invoice information/conditional requirements | PASS |
| /lage-faktura | 006 | Current PDF creation tutorial | PASS |
| /blogg/gratis-fakturaprogram-handverkere | 007 | Free invoice program discovery for tradespeople | PASS |
| /blogg/innhold-i-faktura | 008 | Understand invoice fields | PASS |
| /blogg/hvordan-lage-gratis-faktura | 001, 009 | Beginner free web-invoice creation | PASS |
| /blogg/timeliste-og-faktura | 010 | Work records to checked invoice lines | PASS |
| /blogg/nar-sende-faktura | 002 | Practical timing/payment routines | PASS |
| /instruksjoner#opprett-faktura | 003 | Today's actual invoice-creation steps | PASS |

## 9. Product communication verification

Preserved Free invoice creation, unlimited invoice creation, PDF export, manual delivery, Free PDF watermark, current Premium branding options and login/Create account guidance. InvoiceProduct content and FAQ data are unchanged. The existing instruction note still says:

> Jobbleder sender ikke fakturaen for deg. Premium gir andre valg for PDF-profilen: egen firmalogo eller en ren PDF uten Jobbleder-merking.

EHF remains under development and unavailable. New references expressly say so where future product capability is discussed. No sending/receiving activation, EHF price, Free/unlimited EHF entitlement, future Premium restriction, guaranteed date, access-point status, full accounting functionality, recurring invoicing or compliance guarantee was introduced.

No application, backend, registration, checkout or payment source was changed. No real account, invoice, EHF operation or Premium transaction was performed.

## 10. Legal communication safeguards and limitations

Used only the accepted editorial baseline and exact owner-approved changes. Preserved distinctions between PDF and structured invoices; EHF and other qualifying formats; business transactions and consumers; general requirements, transition and exceptions.

EHF-A01's complete record is unchanged, including legal references, generic exceptions wording, disclaimer, date, FAQ, summary, author and product-unavailable note. No numeric turnover threshold or unverified exemption condition was added.

The historical Lovdata/direct-source access limitations remain. Complete § 1-2 eligibility conditions have not been independently verified. This implementation does not perform new legal research, resolve those limitations, constitute legal certification or certify transaction-specific applicability.

## 11. SEO, listings and structured data

**0** new/removed public pages, URL changes, H1 changes, SEO title changes, SEO meta description changes, canonical changes or redirects. Publication dates are unchanged in every article record. All 18 seoPages records are unchanged, including metadata for the three component-edited invoice landing pages.

Rendered title/description/canonical comparisons passed across the 57 final runs. Root Organization/WebSite and existing FAQPage/Article objects remain unchanged, except the explicitly approved Article.description substitution for id=8. No FAQPage schema was added to any article.

### Expected indirect summary effects

EHF05-001 changes only the summary field of article id=8. It feeds the visible introduction, its /blogg and Faktura-category listing cards, Article.description and related-article card excerpts wherever that article is selected. The separately supplied seoDescription and seoTitle, H1 and date are unchanged.

The final browser checks explicitly verified the introduction, Article.description and both listing cards. Related-card excerpts on the tested invoicing pages (including EHF-A01's related card) changed as expected; existing card hrefs/order stayed intact. EHF-A01's own editorial record and schema did not change. Other non-target article pages can display the shared excerpt through their existing related-card selection; this is an expected indirect render effect, not an edit to those article records.

No claim is made that every generated page/HTML byte is identical: approved additions, shared excerpts, vertical reflow and build fingerprints naturally change. Preservation comparisons used semantic metadata/content/link objects and individual source/record hashes.

### Sitemap and indexability

Final sitemap XML is exactly equal to the captured baseline and contains **47 unique canonical page routes**. No sitemap/robots/metadata/routing helper changed. Local inclusion does not prove production indexing or ranking. No GROWTH.EHF.07/08 optimization was performed.

## 12. Responsive and accessibility verification

| Width × height | Direct pages checked | Exact copy/placement, metadata/CTA preservation, no overflow/runtime errors | New-link keyboard focus |
| --- | ---: | --- | --- |
| 320×1000 | 9 | PASS | 8/8 PASS |
| 375×1000 | 9 | PASS | 8/8 PASS |
| 768×1000 | 9 | PASS | 8/8 PASS |
| 1024×1000 | 9 | PASS | 8/8 PASS |
| 1440×1000 | 9 | PASS | 8/8 PASS |

Native keyboard Tab reached each new contextual link from the preceding focusable control. All 40 checks confirmed correct active label, `:focus-visible`, a solid visible outline at least 2px wide (existing treatment) and in-bounds link geometry. No new interaction/registration behavior was introduced.

Inspected temporary mobile/desktop screenshots of the changed instruction step and seven Batch B sections, including focused links. Final requirements and article link separations were visually rechecked. Text wraps legibly, the existing image/examples remain, and no new link/CTA overlap was found after correction. The 320/tablet/intermediate checks were browser DOM/geometry/focus checks; no claim of a full assistive-technology or WCAG audit.

Header text comparisons use the same 375/1440 baseline widths, respecting existing responsive menus. For intermediate widths, existing header/footer source hashes are unchanged; a mobile-versus-desktop label difference is not a content regression. Responsive image-link colon spacing was normalized for label comparison; destinations and order were not relaxed.

Sixteen temporary screenshots plus baseline/checkpoint/final JSON were used for local review, then removed. No screenshot collection is part of RELEASE R04.

## 13. Protected-content verification

**2/2 protected pages preserved.**

- /timeliste-mal: seoPages record, product/timelist content, renderer, CSS, media, layout, H1, metadata, CTAs/contextual links and download destinations remain unchanged.
- /blogg/gratis-timeliste-mal: blogPosts id=9 matches its complete original record hash; supporting TimelistContents/TimelistComparison renderers and assets are unchanged.

Both were checked in the production browser at 375 and 1440px. Existing text, link lists, metadata, CTAs and schemas matched the baseline. The static PDF `public/downloads/timeliste-mal-jobbleder.pdf` has its original SHA-256. The external weekly generator destination remains `https://laskowskicreative.no/api/jobbleder/user/documents/oneweek-timelist`. The external service was not invoked.

## 14. Regression and source preservation

Phase-entry baseline: **504 tracked/nonignored files**, including the accepted untracked 05A audit and 103 unrelated untracked files. Final inventory: only the five authorized existing source files differ, with this implementation report added. All **499 other phase-entry files** are byte-identical, including the original audit, static download, homepage announcement, EHF landing assets/content, shared metadata/route/navigation/footer code, configuration and dependencies.

Individual record comparisons:
- All **14 non-target articles** are unchanged, including EHF-A01 and protected id=9.
- Reversing only approved additions and replacements in memory reproduces every original article record (all 19), proving no unrelated fields/blocks were changed in shared blogPosts.ts.
- All **18 SEO landing records** are unchanged; three directly targeted landing bodies are changed only in their approved dedicated components.
- Reversing 003 reproduces the entire original invoice instruction record; all other instruction records match their original hashes.
- Deferred 011 seoDescription, 012 manual-delivery note, 013 homepage announcement and 014 landing availability/FAQ remain unchanged.
- Revised 004's original benefit paragraph is still present verbatim and precedes the new paragraph.

Regression browser comparisons at 375/1440 also covered /, /timeliste-mal, /blogg/gratis-timeliste-mal, /ehf-faktura and EHF-A01 (10 page/viewport runs). All own content/metadata/link/CTA/schema comparisons passed; only the expected id=8 related-card excerpt substitution is allowed where displayed.

## 15. Test commands and actual results

### ESLint

`npm.cmd run lint` — **PASS, exit 0**, on final runtime source. The temporary CommonJS browser harness was absent for lint; no suppression/config/dependency changes were made.

### TypeScript

`node_modules/.bin/tsc.cmd --noEmit --incremental false` — **PASS, exit 0**, on final runtime source.

### Production build

`npm.cmd run build` — **PASS, exit 0**, after final layout corrections; existing scripts/framework unchanged. Current output reports 57 generated static entries including non-editorial infrastructure, while the public sitemap remains 47 pages.

One intermediate sandbox build stalled during compilation and was stopped. The same command succeeded outside the sandbox for the Batch A checkpoint and final builds. Existing Node **DEP0205** module.register deprecation warnings remain non-failing. No configuration workaround was added.

### Git diff validation

`git diff --check` and `git diff --cached --check` — **PASS, exit 0**. Reviewed the complete five-file source diff. Existing Git LF→CRLF notices on some edited files are line-ending normalization notices, not whitespace errors. No staged diff.

### Production-preview browser checks

Headless Chrome against local production server `127.0.0.1:3100`: **32 baseline runs**, **5 Batch A checkpoint runs**, and **57 final runs**. Final result: **879 assertions, 0 failures, 0 runtime exceptions or page-load HTTP errors**, 40 focus checks, 8 correct new link instances, 2 unique destination routes HTTP 200, identical 47-route sitemap XML.

The harness was corrected for expected excerpt changes, responsive menu text and approved showcase placement. Actual layout findings were corrected as described in section 4; the stated final results are from the final passing run.

Existing handshake/footprint analytics requests were synthetically fulfilled with HTTP 204 to avoid test-visit ingestion. This is not analytics-service verification. The owned Chrome/server were stopped after every run; temporary harness/evidence were removed. No account or external product operation was tested.

## 16. Deferred backlog

| Record | Preserved field/content | Destination phase / gate |
| --- | --- | --- |
| EHF05-011 | Existing free-program article seoDescription | GROWTH.INVOICE.01 — Invoice SEO Cluster Optimization; fresh owner authorization |
| EHF05-012 | Existing “Jobbleder sender ikke fakturaen for deg” instruction note | GROWTH.EHF.10 — Product Launch |
| EHF05-013 | Current homepage pre-launch announcement | GROWTH.EHF.10 — Product Launch |
| EHF05-014 | Current EHF landing unavailable wording and FAQ | GROWTH.EHF.10 — Product Launch |

For 012–014, fresh owner authorization and verified production availability, eligibility and commercial terms are required. This implementation creates no automatic launch switch and does not authorize any deferred text replacement.

## 17. Complete Git status

### Phase entry

HEAD `eac072da44c64a0f954f5e8edd77aefc2542477c`; index empty. 104 untracked files: accepted 05A report + 103 unrelated files; no tracked modifications.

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

### Final review state

Five unstaged tracked modifications; 105 untracked files (two R04 reports + 103 unrelated files). Index empty, HEAD unchanged.

```text
 M components/product/invoice/InvoiceGuidePage.tsx
 M components/product/invoice/InvoiceRequirementsPage.tsx
 M components/product/invoice/InvoiceShowcase.tsx
 M content/blogPosts.ts
 M content/instructionGuides.ts
?? docs/growth-ehf-05a-existing-content-audit.md
?? docs/growth-ehf-05b-existing-content-implementation.md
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

All 103 unrelated pre-existing paths are preserved and excluded. No ignored environment/build/cache file belongs to the release.

## 18. Exact proposed RELEASE R04 commit scope

**Exactly seven files**, verified against the current working tree:

| File | Status / purpose |
| --- | --- |
| content/blogPosts.ts | Modified: 001, 002, 007–010; scoped paragraphs and existing standalone text-link option |
| content/instructionGuides.ts | Modified: 003 only |
| components/product/invoice/InvoiceShowcase.tsx | Modified: owner-revised additive 004 and two text links |
| components/product/invoice/InvoiceRequirementsPage.tsx | Modified: 005, with separate text-link line |
| components/product/invoice/InvoiceGuidePage.tsx | Modified: 006 |
| docs/growth-ehf-05a-existing-content-audit.md | Existing untracked accepted audit; unchanged by 05B |
| docs/growth-ehf-05b-existing-content-implementation.md | New implementation report |

No additional evidence files are needed for the release. Do not include the 103 unrelated files: historical Phase 7E/8A diagnostics, Phase 9C2 review assets, Phase 7H/8F reports, eight historical contract WebPs and scripts/review-contract-pages.mjs. Their exact paths appear in the complete statuses.

No staging, commit, push, deployment, Vercel setting change or later phase occurred.

## 19. Remaining blockers or limitations

No implementation/acceptance blocker remains for this approved local scope. Owner review and separate publication authorization remain outstanding.

Verification is local production preview, not deployed-edge, search-indexing, authenticated application, backend, external PDF generator or real analytics acceptance. Existing legal verification limitations remain; no EHF feature availability, entitlement or compliance certification is claimed. Accessibility checks are focused browser/keyboard review, not full assistive-technology certification.

## 20. Final acceptance assessment

- Implemented records: **10/10**.
- Deferred records preserved: **4/4**.
- Protected pages preserved: **2/2**.
- New contextual links: **8/8**.
- Direct target pages: **9/9**.
- Public sitemap: **47 unchanged routes**.
- Lint, TypeScript, production build, browser/keyboard checks and diff/scope validation: **PASS**.
- Proposed RELEASE R04: **7 files**.

The original audit remains intact. All work stops here pending owner review; no GROWTH.EHF.06 or subsequent phase is started.

**GROWTH.EHF.05B — COMPLETE — READY FOR OWNER REVIEW**

