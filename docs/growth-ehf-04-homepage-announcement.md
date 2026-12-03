# GROWTH.EHF.04 — Homepage announcement

3 December 2026 (Europe/Berlin). Repository: `C:/Users/ddlas/Code/jobbleder-site`.

**GROWTH.EHF.04 — COMPLETE — READY FOR OWNER REVIEW**

Exactly one additive, pre-launch EHF announcement was implemented. All supplied wording is preserved, EHF is explicitly unavailable, and both approved destinations work on the local production preview. No homepage redesign, new route, dependency or analytics change was made. Owner acceptance and publication authorization are still required.

## Implementation and architecture

`components/home/Homepage.tsx` still renders the existing homepage. Its only source changes are an import and one `<EhfAnnouncement />` insertion. Removing those two additions exactly reproduces the phase-entry source.

The narrowly scoped `components/home/EhfAnnouncement.tsx` contains the approved copy and two Next.js `Link` elements. Its CSS is isolated in `components/home/ehfAnnouncement.module.css`. It reuses the existing shared button/link classes, colors, focus treatment and typography conventions inside the homepage's existing `SectionContainer`; no nested container or generic announcement framework was introduced.

Placement remains appropriate: after the hero's registration guidance and before the main overview image. The original H1, hero copy, filled-blue `Start gratis` button and supporting link remain above the announcement, at unchanged coordinates and sizes in the tested viewports. Existing sections and images move downward by the additive section's height; they are not removed or reordered.

The isolated component provides a contained place for a separately approved post-launch update. No release toggle, availability automation or future-phase implementation was added.

## Final approved Norwegian content

**Badge:** Kommer til Jobbleder

**H2:** EHF-fakturering kommer til Jobbleder

**Intro:** Vi forbereder Jobbleder for fremtidens fakturering.

Med de nye kravene til elektronisk fakturering fra 2027 blir det stadig viktigere for håndverkere og små bedrifter å ha gode digitale arbeidsverktøy.

Vi jobber med å gjøre EHF-fakturering til en naturlig del av Jobbleder – fra utført arbeid til ferdig faktura.

**Primary CTA:** Les mer om EHF-fakturering → `/ehf-faktura`

**Secondary CTA:** Les om de nye fakturakravene → `/blogg/nye-krav-til-e-fakturering-2027`

**Availability disclaimer:** EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder.

The arrows above describe destinations in this report; the announcement adds no decorative arrows or icons. No supplied sentence was rewritten, and no new marketing or legal claim was introduced.

## Visual implementation and safeguards

- A light slate background, thin border, 12px radius and a maximum width of 1040px distinguish the section without an overlay or interruption.
- The H2 is smaller than the existing H1. Body copy is 16px; badge, disclaimer and secondary link are 14px. Existing brand blue is used for the badge, links and primary outline button.
- The announcement's primary link is an outline button, more prominent than its underlined secondary link, while the hero's filled-blue registration CTA retains the strongest emphasis.
- Copy/actions stack on mobile and form two columns from 768px. The longest small-screen button label wraps rather than overflowing.
- Badge and disclaimer are ordinary readable content, not icons, tooltips or hidden conditions.
- The section is static and server-rendered. There are no popups, modals, sticky/dismissible banners, timers, new animations, fake screenshots, new dependencies or client-side announcement state.

The copy says Jobbleder is preparing EHF functionality and explicitly says it is not available. It makes no claim about current sending/receiving, a guaranteed release date, regulatory compliance, free/unlimited EHF, pricing, Premium restrictions or access-point status. The existing free/current-product hero remains separate. No accepted legal conclusion was reopened.

## CTA and internal-link verification

Both announcement links use the established internal-navigation convention and returned HTTP 200 in the local production preview. Both appear in server-rendered homepage HTML. The landing page and educational article source files were not modified.

Only these two new links were added to the site. Removing the announcement from a DOM clone restores the homepage's previous link list and text exactly. The existing registration CTA still points to `https://app.jobbleder.no/`; its markup, label, position and dimensions match the baseline. The existing `Se hvordan det fungerer` anchor was clicked successfully and still reaches `#workflow-title` below the sticky header.

External account creation/login was not exercised; no registration flow was changed.

## Responsive and accessibility verification

Local production browser checks used 1000px-high viewports:

| Width | Result | Announcement primary / secondary target height |
| --- | --- | --- |
| 320px | PASS | 71px / 44px |
| 375px | PASS | 48.5px / 44px |
| 768px | PASS | 71px / 44px |
| 1024px | PASS | 48.5px / 44px |
| 1440px | PASS | 48.5px / 44px |

At every width, checks confirmed no horizontal overflow, exactly one unchanged homepage H1, correct heading hierarchy, one announcement section/H2, readable badge/disclaimer, correct link labels and destinations, and no overlap with either the preceding hero copy or following overview image. Screenshots of the announcement were visually inspected at all five widths. Its static position was verified; it does not cover adjacent content.

Keyboard Tab and Shift+Tab moved between the new links. Both matched `:focus-visible` and had a visible 3px solid outline. The original hero/registration CTA remained accessible. No runtime exceptions or homepage-load HTTP errors were observed. This is focused browser/accessibility verification, not a full assistive-technology or WCAG certification.

## Before-and-after evidence

The retained PNGs are documentation-only, outside `public/`:

| View | Before | After | Full announcement |
| --- | --- | --- | --- |
| Mobile, 375×1000 | [Before](growth-ehf-04-evidence/before-home-375.png) | [After](growth-ehf-04-evidence/after-home-375.png) | [Announcement](growth-ehf-04-evidence/after-announcement-375.png) |
| Desktop, 1440×1000 | [Before](growth-ehf-04-evidence/before-home-1440.png) | [After](growth-ehf-04-evidence/after-home-1440.png) | [Announcement](growth-ehf-04-evidence/after-announcement-1440.png) |

Before/after top frames use the same viewport and scroll position. Announcement frames scroll to the new section for complete copy/disclaimer review. Additional temporary screenshots at the other required widths were inspected and removed after review.

## SEO preservation

Browser comparisons passed at all five widths for the exact phase-entry title, description, canonical, Open Graph/Twitter fields, robots metadata and complete JSON-LD objects.

- Title: `Jobbleder – Faktura, kontrakt, timeliste og tilbud på minutter`.
- Description: `Lag faktura, kontrakt, timeliste og tilbud enkelt i nettleseren. Jobbleder er laget for håndverkere og små bedrifter.`
- Canonical: `https://www.jobbleder.no/`.
- Structured data: unchanged Organization and WebSite objects; the announcement adds no schema.
- Indexability: HTTP 200, no noindex in HTML/X-Robots-Tag and unchanged robots output.
- Sitemap XML is exactly equal to the baseline and still contains 47 public URL entries. No public route was added.

Metadata, sitemap, robots and route configuration files were not edited.

## Regression verification

An exact browser comparison of the homepage with the announcement excluded passed for all existing body text, heading order, links, hero markup/geometry, image sources/alt text/dimensions and complete navigation/footer markup. All visible images decoded successfully before capture. The original homepage copy and layout source were preserved except for the two-line additive integration.

Before and after previews returned HTTP 200 for `/ehf-faktura`, EHF-A01, `/fakturaprogram-gratis`, `/timeliste-mal` and `/tilbud-mal`. Final titles, descriptions and canonicals for these five destinations match their unchanged source content. Their source files, layouts, styles and media remain byte-identical to phase entry. Raw generated HTML/build fingerprints were not used as a regression equality criterion because build identifiers can change.

No existing article, landing page, global navigation, footer, screenshot, dependency, configuration or environment file was modified. Source hash verification covers all phase-entry tracked/nonignored files; only `Homepage.tsx` differs. The owner confirmed the prior R01/R02 publications; this task did not independently retest the production deployment.

## Technical checks

### Project lint

`npm.cmd run lint` — PASS, exit 0.

### TypeScript validation

`node_modules/.bin/tsc.cmd --noEmit --incremental false` — PASS, exit 0.

### Production build

`npm.cmd run build` — PASS, exit 0. The route inventory remains unchanged. Existing Node DEP0205 module.register deprecation notices are non-failing.

### Git diff validation

`git diff --check` — PASS. The homepage integration diff contains only the component import and insertion. No production source changed after the passing checks.

### Browser execution and limitations

Headless Chrome used a local production preview at `127.0.0.1:3100`. Both the baseline and final checks were executed. The five-width comparison and keyboard tests passed. The preview/browser were stopped after verification.

The harness fulfilled existing handshake/footprint requests synthetically with 204 to avoid sending analytics test visits. These are not analytics delivery results. No analytics implementation was modified. Production edge behavior, external account creation, application/backend functionality, legal research and performance/assistive-technology certification were not performed. No dependency installation was needed.

## Files and exact RELEASE R03 scope

Repository at phase entry: branch `main`, HEAD `ec79a0a0a08a608bd4da16e43edd3eb18b6ad0e8`. The index was empty and remains empty.

The complete R03 candidate is exactly these ten files: three runtime source files, this report and six requested review captures.

| Path | Purpose / current status |
| --- | --- |
| `components/home/Homepage.tsx` | Two-line additive integration; unstaged tracked modification |
| `components/home/EhfAnnouncement.tsx` | Scoped announcement component; new/untracked |
| `components/home/ehfAnnouncement.module.css` | Scoped responsive styles; new/untracked |
| `docs/growth-ehf-04-homepage-announcement.md` | This report; new/untracked |
| `docs/growth-ehf-04-evidence/before-home-375.png` | Mobile baseline; new/untracked |
| `docs/growth-ehf-04-evidence/after-home-375.png` | Mobile final top frame; new/untracked |
| `docs/growth-ehf-04-evidence/after-announcement-375.png` | Mobile full announcement; new/untracked |
| `docs/growth-ehf-04-evidence/before-home-1440.png` | Desktop baseline; new/untracked |
| `docs/growth-ehf-04-evidence/after-home-1440.png` | Desktop final top frame; new/untracked |
| `docs/growth-ehf-04-evidence/after-announcement-1440.png` | Desktop full announcement; new/untracked |

No Phase 02/03 files need new changes for this release. The retained PNGs support the requested before/after review and are not runtime assets. Temporary scripts and other captures are excluded and removed.

### Verified exclusions

The unrelated count was checked against the current individual-file Git inventory: **103 pre-existing untracked files**, all preserved. Exclude all files under `docs/phase-7e-diagnostics/`, `docs/phase-8a-diagnostics/` and `docs/phase-9c2-review/`, the older Phase 7H/8F production verification reports, the eight historical contract WebP derivatives and `scripts/review-contract-pages.mjs`.

There are 112 individual untracked files after this phase: nine R03 additions plus the 103 unrelated exclusions. Alongside the one tracked homepage modification, the full status has 113 entries. Do not include unrelated paths through broad staging. Local ignored build/cache/environment files are also outside the release scope.

### Complete current Git status

```text
 M components/home/Homepage.tsx
?? components/home/EhfAnnouncement.tsx
?? components/home/ehfAnnouncement.module.css
?? docs/growth-ehf-04-evidence/after-announcement-1440.png
?? docs/growth-ehf-04-evidence/after-announcement-375.png
?? docs/growth-ehf-04-evidence/after-home-1440.png
?? docs/growth-ehf-04-evidence/after-home-375.png
?? docs/growth-ehf-04-evidence/before-home-1440.png
?? docs/growth-ehf-04-evidence/before-home-375.png
?? docs/growth-ehf-04-homepage-announcement.md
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

## Final readiness and remaining work

All twelve acceptance criteria passed; no implementation blocker remains. The result is ready for owner review. This is not approval to publish or a statement that EHF functionality is available.

Await explicit owner acceptance and publication authorization before a separately authorized R03 release. No staging, commit, push, deployment, Vercel change or GROWTH.EHF.05 work occurred.

**GROWTH.EHF.04 — COMPLETE — READY FOR OWNER REVIEW**
