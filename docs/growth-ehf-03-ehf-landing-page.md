# GROWTH.EHF.03 / GROWTH.EHF.03A — EHF landing page acceptance

3 December 2026 (Europe/Berlin). Repository: `C:/Users/ddlas/Code/jobbleder-site`.

**GROWTH.EHF.03A — ACCEPTANCE AUDIT COMPLETE — READY FOR OWNER REVIEW**

The existing landing page was retained. Three narrow gaps were corrected: exact metadata, the missing EHF-A01 inbound link, and explicit clarification that every project need not use all workflow stages. No redesign or architectural refactoring was performed. All acceptance checks below passed locally. Owner acceptance and publication authorization remain outstanding.

## Architecture assessment

- `/ehf-faktura` is a content entry in `seoPages`, imported from `content/ehfProduct.ts`. That module uses a type-only `SEOPage` import; there is no runtime import cycle.
- `app/(seo)/[slug]/page.tsx:54` looks up entries by slug; its existing `generateStaticParams` produces the EHF path. The branch at line 83 renders `EhfProductPage` only after a successful content lookup. There is no separate `app/ehf-faktura` route or duplicate route entry.
- `components/product/ehf/EhfProductPage.tsx` composes the established `SiteHeader`, `SiteFooter`, `SectionContainer`, `ProductMedia`, registration constants and `FAQAccordion`. The existing EHF CSS module is scoped to this page.
- The existing slug-route `generateMetadata` reads title/description from the content entry, uses `siteUrl` for canonical URLs and the shared social metadata helper. The root `%s | Jobbleder` template supplies the brand suffix once. The component does not generate competing metadata.
- `app/sitemap.ts:36` automatically includes the entry. The existing route-specific Open Graph image reads the same collection. No sitemap, robots or hostname configuration change was needed.
- FAQ JSON-LD is generated once by the dedicated component from the same eight items rendered by `FAQAccordion`. The generic renderer is bypassed, so it does not emit a second FAQ schema.
- All 17 other landing-page records are unchanged. Existing data-driven topic navigation can discover the new Faktura entry through its established mechanism; no global navigation or homepage edit was made.

The dedicated product component is appropriate for the supplied multi-section copy. No unnecessary parallel routing or metadata system was identified.

## Original findings and corrections

| Finding at audit entry | Narrow correction |
| --- | --- |
| Title was `EHF-fakturering for håndverkere – under utvikling`; description differed from the full specification. | Updated only `ehfSeoPage.title` and `.description` to the exact required values, preserving the existing title template. |
| EHF-A01 had no link to the landing page. | Added one `textLink` immediately after the under-development note in its Jobbleder EHF preparation section: `EHF-fakturering for håndverkere` → `/ehf-faktura`. |
| The numbered workflow did not explicitly state that stages are optional. | Added: `Du velger dokumentene og arbeidsflyten som passer oppdraget. Du trenger ikke bruke alle stegene.` No stage or visual design was changed. |

All other supplied landing copy and safeguards remain. The target article comparison confirms that removing the one new link reproduces the complete phase-entry article object exactly, preserving legal content, previous corrections, H1, metadata, publication date, disclaimer, references and CTA. All other 18 article records are unchanged.

## Exact metadata and SEO acceptance

| Criterion | Verified result |
| --- | --- |
| Public route | `/ehf-faktura`; HTTP 200 on the production preview |
| H1 | Exactly one: `EHF-fakturering for håndverkere og små bedrifter` |
| Final HTML title | `EHF-faktura for håndverkere og små bedrifter | Jobbleder` |
| Meta description | `Jobbleder forbereder EHF-fakturering for håndverkere og små bedrifter. Samle kunder, prosjekter, timelister og fakturaer på ett sted.` |
| Canonical | `https://www.jobbleder.no/ehf-faktura` |
| Indexability | No noindex in HTML or X-Robots-Tag; existing robots allows public crawling and does not disallow this path |
| Topic | `faktura` |
| Open Graph | Correct page-specific title, description and route image; PNG endpoint returned HTTP 200 and image was visually inspected |
| Sitemap | Exactly one canonical entry for this URL |
| Breadcrumb | Existing product-page pattern: Hjem → current EHF-fakturering; home link works and current item has `aria-current="page"` |
| Structured data | Valid root Organization/WebSite plus exactly one FAQPage containing the eight rendered questions/answers |
| Duplicate routes | None found; existing collection slugs remain unique and there is no competing dedicated route |

No Product, Offer, rating, pricing or EHF availability schema was introduced. Local indexability is not a claim of production deployment or search-engine indexing.

## Product safeguards and workflow

The hero contains both `Kommer til Jobbleder` and `EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder.` Both were visible in the first 1000px-high viewport at all five tested widths. The screenshot is the existing current-product overview and is labelled `Dagens Jobbleder`; its caption also states that EHF is under development. There is no simulated EHF sending/receiving UI.

The five displayed stages were verified in order:

1. Kunde og prosjekt.
2. Tilbud og kontrakt.
3. Arbeidstimer og timelister.
4. Faktura.
5. EHF-fakturering — explicitly `Under utvikling`, with a distinct blue background and 3px left border.

The new sentence makes the choice of documents/workflow explicit and removes any suggestion that every project must pass through all five stages.

The entire page and FAQ were reviewed. No claim of current EHF sending/receiving, guaranteed compliance/release date, free or unlimited EHF, unapproved pricing, full accounting functionality or Jobbleder Peppol access-point status was found. The accounting FAQ expressly states that Jobbleder is not a full accounting system. Generic explanations of EHF/Peppol are distinct from Jobbleder's future capability.

Current customers/projects, work registration, documents and invoicing descriptions are consistent with the existing repository's homepage, product and instruction content. This is repository/content consistency verification, not authenticated application or backend acceptance testing. Previously accepted legal conclusions were not reopened or extended.

## CTAs and links

All three registration CTAs use the established `APPLICATION_URL`, `https://app.jobbleder.no/`, with the existing login/Create account guidance:

- Hero: `Start gratis med Jobbleder`.
- Preparation section: `Opprett en gratis konto`.
- Final section: `Start gratis med Jobbleder`.

The hero secondary CTA is exactly `Les om de nye fakturakravene` → `/blogg/nye-krav-til-e-fakturering-2027`. The requirements section also links to that article. Registration CTAs promote current functionality alongside the explicit unavailable-EHF notice. No registration flow, waitlist, form or analytics change was introduced. No account was created and the external login flow was not exercised.

| Suggested destination | Acceptance result |
| --- | --- |
| `/blogg/nye-krav-til-e-fakturering-2027` | Two contextual links on the page; HTTP 200 |
| `/fakturaprogram-gratis` | Linked from Fakturaer; HTTP 200 |
| `/timeliste-mal` | Linked from Timelister; HTTP 200 |
| `/tilbud-mal` | Linked from Tilbud; HTTP 200 |
| `/kontrakt-mal` | Linked from Kontrakter; HTTP 200 |
| `/blogg/timeliste-og-faktura` | Destination checked, HTTP 200; not forced into the supplied copy |
| `/faktura-krav` | Destination checked, HTTP 200; not forced into the supplied copy |

Every implemented root-relative main-content destination was checked: seven unique URLs including the home breadcrumb and original product screenshot. No unpublished EHF article is linked. The rendered EHF-A01 page contains exactly one anchor to `/ehf-faktura`, with the authorized anchor text and placement.

## Responsive and accessibility acceptance

| Width × height | Result |
| --- | --- |
| 320×1000 | PASS |
| 375×1000 | PASS |
| 768×1000 | PASS |
| 1024×1000 | PASS |
| 1440×1000 | PASS |

At every size, automated browser checks confirmed no horizontal page overflow, exactly one H1, no skipped semantic heading levels, hero badge/notice visibility, the five workflow headings and final-stage distinction, registration targets at least 44px high, and valid FAQ schema matching rendered answers. All eight FAQ buttons opened the corresponding visible answer. A focused FAQ was operated with Enter; `aria-expanded` changed correctly and the browser confirmed `:focus-visible` with a nonzero outline. No runtime exceptions or article-load HTTP error responses were recorded.

Hero screenshots were visually inspected at every required width. Workflow/FAQ screenshots were inspected at 375px and 1440px; DOM checks covered them at every required size. The existing design, CSS, responsive breakpoints and screenshot assets were preserved. This is focused acceptance testing, not a full assistive-technology or WCAG conformance audit.

## Existing-page regression verification

Before applying corrections, browser baselines were captured for `/`, `/fakturaprogram-gratis`, `/timeliste-mal` and `/tilbud-mal` at 375×1000 and 1440×1000. The final build was checked again at the same eight page/viewport combinations.

Exact comparisons passed for title, description, canonical, Open Graph fields, heading text/geometry, displayed image sources/alt text/geometry, document height, overflow and header/footer text. Before/after screenshots were visually compared for the mobile homepage and desktop product pages. No layout or metadata regression was found. Homepage, navigation, footer, layouts and media source files are byte-identical to phase entry. All 17 other landing records and all 18 non-target articles retain their phase-entry content hashes.

## Technical verification

### Project lint

`npm.cmd run lint` — PASS, exit 0.

### TypeScript

`node_modules/.bin/tsc.cmd --noEmit --incremental false` — PASS, exit 0.

### Production build

`npm.cmd run build` — PASS, exit 0. Existing Node DEP0205 module.register deprecation notices remain non-failing. The build statically generates the EHF route through the established collection.

### Git diff and preservation

`git diff --check` — PASS. Phase-entry/exit file hashes confirm modifications only to `content/ehfProduct.ts` and `content/blogPosts.ts`, plus creation of this report. All other phase-entry files, including the original implementation components and unrelated untracked material, are unchanged. No dependencies, configuration, environment variables or verification fixtures were changed.

### Browser and environment

Headless Chrome used a local production preview at `127.0.0.1:3100`. Before/after regression and corrected-page acceptance were executed, not inferred from build success. Analytics handshake/footprint requests were synthetically fulfilled with HTTP 204 by the test harness to avoid sending test visits upstream; those responses are not analytics verification. The preview/browser were stopped and temporary scripts/screenshots removed after review.

Production edge behavior, search indexing, analytics ingestion, authenticated registration and application/backend functionality were not tested. No dependency installation or legal research was performed in this acceptance phase. Existing legal-source qualifications remain in the earlier editorial report; this audit does not claim to resolve them or certify compliance.

## Files and RELEASE R02 scope

Created in 03A: `docs/growth-ehf-03-ehf-landing-page.md`.

Modified in 03A: `content/ehfProduct.ts` (exact metadata and optional-workflow sentence) and `content/blogPosts.ts` (one EHF-A01 inbound link). No other source file was modified by the acceptance corrections.

The complete combined **GROWTH.EHF.03 + GROWTH.EHF.03A / RELEASE R02** candidate is exactly seven files:

| File | Ownership / current status |
| --- | --- |
| `app/(seo)/[slug]/page.tsx` | 03 route selection; unstaged tracked modification |
| `content/seoPages.ts` | 03 collection integration; unstaged tracked modification |
| `content/ehfProduct.ts` | 03 supplied landing content; 03A metadata/workflow correction; untracked |
| `components/product/ehf/EhfProductPage.tsx` | 03 product component; untracked |
| `components/product/ehf/ehfProduct.module.css` | 03 scoped styles; untracked |
| `content/blogPosts.ts` | 03A single inbound link; unstaged tracked modification |
| `docs/growth-ehf-03-ehf-landing-page.md` | 03A audit/report; untracked |

Branch `main`, HEAD `cd2cc6f`. The index is empty. The Phase 02 article/report are already in HEAD; the only new article-file diff for R02 is the authorized inbound link. No broad staging command was run or is proposed.

There are **103 unrelated pre-existing untracked files to exclude**: all files inside `docs/phase-7e-diagnostics/`, `docs/phase-8a-diagnostics/` and `docs/phase-9c2-review/`; the older Phase 7H/8F production-verification reports; eight historical contract WebP derivatives; and `scripts/review-contract-pages.mjs`. The complete individual-file status below identifies every path. Do not include these in R02. Ignored local environment/build/cache output is also outside the release scope.

### Complete current Git status

```text
 M app/(seo)/[slug]/page.tsx
 M content/blogPosts.ts
 M content/seoPages.ts
?? components/product/ehf/EhfProductPage.tsx
?? components/product/ehf/ehfProduct.module.css
?? content/ehfProduct.ts
?? docs/growth-ehf-03-ehf-landing-page.md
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

## Remaining limitations, backlog and final assessment

No acceptance blocker remains. This establishes readiness for owner review of the marketing implementation, not production EHF availability, complete legal certification or publication authorization.

No additional technical correction or redesign is recommended from this audit. After explicit owner acceptance and release authorization, a separate release task can stage only the seven reviewed files, run the authorized release process and verify the resulting production URLs/metadata. Future EHF availability/pricing communication must remain separately approved. No GROWTH.EHF.04 work was started.

**GROWTH.EHF.03A — ACCEPTANCE AUDIT COMPLETE — READY FOR OWNER REVIEW**

Nothing was staged, committed, pushed or deployed. Vercel settings were not changed. Await explicit owner acceptance and publication authorization.
