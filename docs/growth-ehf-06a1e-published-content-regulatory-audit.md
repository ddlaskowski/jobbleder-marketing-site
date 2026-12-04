# GROWTH.EHF.06A.1E — Published Content Regulatory Audit

Research observations: 3 December 2026. Recovery, report finalization and integrity verification: 4 December 2026, Europe/Berlin. Repository: `C:/Users/ddlas/Code/jobbleder-site`. Canonical production origin: https://www.jobbleder.no.

**GROWTH.EHF.06A.1E — AUDIT COMPLETE — AWAITING OWNER REVIEW**

**REGULATORY BASELINE — READY FOR CONSOLIDATION**

This status authorizes no implementation or release. RELEASE R05 remains HOLD.

## 1. Executive summary

All 12 requested registry sources were retrieved as actual official documents: seven legal/administrative sources and five technical references. Three supplementary official references were also successfully inspected. No required source remains blocked. All ten research questions have a verified, bounded answer; individual-business eligibility and calculations beyond the literal turnover wording are not certified.

Production observation confirms R04: all ten approved texts and all eight approved contextual links are present. All 47 sitemap URLs returned HTTP 200. A02 returned HTTP 404 and is absent from production sitemap and article/category listings. Local A02 remains accepted and unpublished.

The register contains 28 findings: **17 KEEP, 2 UPDATE, 0 REMOVE, 0 VERIFY, 3 ENRICH, 6 DEFER**. Severity: **P0 0, P1 2, P2 5, P3 21**. KEEP severity P3 means no defect and no requested change; it is included only to meet the uniform record format. No material legal/product misrepresentation was observed. One narrow A01 correction supplies the express agreement condition for transitional alternative formats; one important qualification names ELMA/approved SMP registration. Proposed changes are text only and need owner approval.

Only this report is persistent new work. All 517 phase-entry files, including 15 accepted A02 files and 103 unrelated untracked files, are preserved byte-for-byte.

## 2. Project boundary

Read-only Jobbleder Page audit, with one authorized report. Examined public marketing source, existing local build HTML, historical implementation evidence and unauthenticated public HTML. No Jobbleder App/backend/admin/database/infrastructure repository or authenticated application was inspected. No runtime, dependency, configuration, environment, asset or roadmap edit. No staging, commit, push, deployment, Vercel action, A02 publication or A03 implementation.

Historical evidence read: `docs/growth-ehf-02-main-editorial-article.md`, `docs/growth-ehf-03-ehf-landing-page.md`, `docs/growth-ehf-04-homepage-announcement.md`, `docs/growth-ehf-05a-existing-content-audit.md`, `docs/growth-ehf-05b-existing-content-implementation.md`, and `docs/growth-ehf-06b3-a02-ehf-educational-article.md`. Their older gate/authorization statements are historical, not current legal authority or replacement for the owner’s accepted campaign baseline.

## 3. Phase-entry Git state

| Check | Actual entry state |
| --- | --- |
| Branch | main |
| HEAD | 02d2e2e7459e5e12e540177d36f19a069b4dc601 |
| Index | Empty |
| Tracked/nonignored existing files hashed | 517 |
| Status entries | 118: 3 modified + 115 untracked |
| Accepted A02 scope | 15: six runtime, one report, eight evidence images |
| Unrelated untracked | 103; preserved and excluded from this audit |

Actual state matches the expected accepted baseline. The three modified tracked files are `app/blogg/[slug]/page.tsx`, `components/blog/blogProductExample.module.css`, and `content/blogPosts.ts`. No reset/clean/checkout/restore/stash was used. Complete entry status and SHA-256 inventory are retained in §§21–22.

## 4. Regulatory source registry

| ID / authority type | Actual document and URL | Dates / version |
| --- | --- | --- |
| LEG-001 — Enacted amending statute | [Lov om endringer i bokføringsloven og enkelte andre lover på finansmarkedsområdet (pliktig digital bokføring og e-fakturering mv.) - Lovdata](https://lovdata.no/dokument/LTI/lov/2026-06-19-39) | 19 June 2026; announced 19 June 12:05; Part I effective 2027/2030 via LEG-002/003 |
| LEG-002 — Commencement regulation | [Delt ikraftsetting av lov 19. juni 2026 nr. 39 om endringer i bokføringsloven og enkelte andre lover på finansmarkedsområdet (pliktig digital bokføring og e-fakturering mv.) - Lovdata](https://lovdata.no/dokument/LTI/forskrift/2026-06-19-1154) | 19 June 2026; announced 22 June 13:20; 1 July 2026 / 1 January 2027 / 1 January 2030 |
| LEG-003 — Transitional regulation | [Forskrift om overgangsregel til lov 19. juni 2026 nr. 39 om endringer i bokføringsloven og enkelte andre lover på finansmarkedsområdet (pliktig digital bokføring og e-fakturering mv.) - regjeringen.no](https://www.regjeringen.no/no/dokumenter/forskrift-om-overgangsregel-til-lov-19.-juni-2026-nr.-39-om-endringer-i-bokforingsloven-og-enkelte-andre-lover-pa-finansmarkedsomradet-pliktig-digital-bokforing-og-e-fakturering-mv/id3173726/) | 25 September 2026; immediate effect; receipt deadline 1 January 2030 |
| LEG-004 — Amending regulation (future-effective provisions) | [Forskrift om endring i bokføringsforskriften - Lovdata](https://lovdata.no/dokument/LTI/forskrift/2026-09-29-1933) | 29 September 2026; announced 14:45; corrected 5 October 2026 (§8-14-2 typo); effective immediately / 2027 / 2028 / 2030 |
| LEG-005 — Administrative interpretation | [Forskrifter til lovendringer om digital bokføring og e-fakturering - Skatteetaten](https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/forskrifter-til-lovendringer-om-digital-bokforing-og-e-fakturering/) | Published/issued 30 September 2026 |
| LEG-006 — Administrative dispensation practice | [Dispensasjon fra enkelte bestemmelser i bokføringsloven og bokføringsforskriften - Skatteetaten](https://www.skatteetaten.no/rettskilder/type/uttalelser/uttalelser/dispensasjon-fra-enkelte-bestemmelser-i-bokforingsloven-og-bokforingsforskriften/) | Published/issued 2 October 2026; supersedes 27 January 2025 guidance; new section 5 |
| LEG-007 — Administrative interpretation / Q&A | [Krav til å utstede elektronisk faktura fra 1. januar 2027 – spørsmål og svar - Skatteetaten](https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/krav-til-a-utstede-elektronisk-faktura-fra-1.-januar-2027--sporsmal-og-svar/) | Published/issued 1 December 2026 |
| TECH-001 — DFØ technical guidance | [Elektronisk handelsformat (EHF) \| Anskaffelser.no](https://www.anskaffelser.no/kategorispesifikk-veiledning/fagsystemer-digitale-anskaffelser/elektronisk-handelsformat-ehf) | Updated 13 August 2026 |
| TECH-002 — OpenPeppol framework | [Peppol Interoperability Framework - OpenPeppol](https://peppol.org/learn-more/peppol-interoperability-framework/) | No publication/update date observed |
| TECH-003 — OpenPeppol country profile | [Norway - OpenPeppol](https://peppol.org/learn-more/country-profiles/norway/) | Updated 16 March 2026 |
| TECH-004 — Technical standard | [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/) | Version 3.0.22 at retrieval; mutable documentation URL |
| TECH-005 — Technical response standard | [BIS Invoice Response 3.2](https://docs.peppol.eu/poacc/upgrade-3/profiles/63-invoiceresponse/) | BIS Invoice Response 3.2 at retrieval; mutable documentation URL |

Supplementary official sources: | ID | Actual document | Relevant provision |
| --- | --- | --- |
| REF-001 | [Regnskapsloven](https://lovdata.no/dokument/NL/lov/1998-07-17-56/KAPITTEL_1) | §1-2: accounting-obligated forms incl. AS/ASA; ENK conditions |
| REF-002C | [Skatteforvaltningsforskriften](https://lovdata.no/dokument/SF/forskrift/2016-11-23-1360/KAPITTEL_7-2) | §8-2-1 second paragraph, exclusions a–j |
| REF-003 | [DFØ — Krav til digitalisering i offentleg regelverk](https://www.anskaffelser.no/nn/anskaffelsesregelverk/krav-til-digitalisering-i-offentleg-regelverk) | Elektronisk faktura og betaling; updated 15 December 2025 |

REF-001 consolidated page identifies last amendment LOV-2025-06-20-106 effective 1 January 2026. REF-002C §8-2-1 amendment note: 25 June 2025 no.1297. These are the observed cross-reference versions, not a guarantee against future amendment.

## 5. Actual source retrieval results

| ID | HTTP | Retrieved UTC | HTML SHA-256 |
| --- | --- | --- | --- |
| LEG-001 | 200 | 2026-12-03T17:49:44.181Z | 8d7a2dd51866fd4f4d443f6d9caa11056cc599fef43c7fd7e909d3360bb5b89b |
| LEG-002 | 200 | 2026-12-03T17:49:44.195Z | 216a967b10383c958e370cf84104542a327ea1488e8bbf3fae890cc063741444 |
| LEG-003 | 200 | 2026-12-03T17:49:44.345Z | eec2340907b58f56fd0fac9a0f13b00cbfdc0573b70437be7e7b0dafeb4a45a6 |
| LEG-004 | 200 | 2026-12-03T17:49:44.415Z | 21c1d88379e348d8772a9844886e64a744359b8ad79788d4a8647e15746bb38d |
| LEG-005 | 200 | 2026-12-03T17:49:44.788Z | 6cbed267cff9de420c86e30c9baef00ad9b00522a98eee87606a5f0619158c29 |
| LEG-006 | 200 | 2026-12-03T17:49:44.883Z | 1139d50ce5cea6c467582bd37f9c05f4f0cffe4c95cd4351165b23d7885edde6 |
| LEG-007 | 200 | 2026-12-03T17:49:45.011Z | 37e31a5352f559d0e9031bf36ccffc0b2796eec43c4e886004be3c1ae9feaa50 |
| TECH-001 | 200 | 2026-12-03T17:49:45.286Z | c225721efdac30f2cbf3fcb12ff18cc736ebd9c60bce2747d8f2a23ee4ac6030 |
| TECH-002 | 200 | 2026-12-03T17:49:45.593Z | ac0bd4f9c3fd69c9e140e412411fab05fa851c49c0787e574625ee6a4f22940c |
| TECH-003 | 200 | 2026-12-03T17:49:45.762Z | eed701498fc5e38139472786a320a65f998652632f1277ccd9420d4a1c62836f |
| TECH-004 | 200 | 2026-12-03T17:49:46.277Z | 379a4682ebd3480cf5760088814ff0228cde5067541dcd7421ac0ea7160bc8bd |
| TECH-005 | 200 | 2026-12-03T17:49:46.056Z | e20c95f0b89dc7800a8011c1e6f36858dddccda6a840b29784d1d25a82f54392 |
| REF-001 | 200 | 2026-12-03T17:54:21.032Z | 011fc9a39a2cc0fc5396c80609c55e5cf6ac12b414b37c1f9fe4f9fdf3b478c3 |
| REF-002C | 200 | 2026-12-03T17:55:55.003Z | 6cd24061e1ab7388958f19516f3ccd316d2fc6e6bcfbb21893c3e16afd3cd167 |
| REF-003 | 200 | 2026-12-03T17:54:21.626Z | 671f66e46ac5991dfde737397a8e29c447e97d5736cf2ba2b28b448549f6e0b5 |

Method: ordinary HTTPS requests using Node with the system certificate store; actual returned HTML parsed for main content, headings, paragraphs, links, metadata and JSON-LD. No access restrictions were bypassed. The web tool could not open several exact Lovdata candidates and the Q&A; ordinary requests successfully retrieved them. LEG-001’s candidate `/NL/lov/2026-06-19-39` was replaced by the official original enactment `/LTI/lov/2026-06-19-39`, whose substantive Part I and Part VII were inspected. This is not a claim that the candidate URL succeeded.

Initial sandbox network requests for supplementary pages failed; an approved network retry succeeded. REF-002 and REF-002B returned HTTP 200 but showed the table of contents/other selected content rather than the needed provision. They were not counted as substantive verification. Following Lovdata’s own section link produced REF-002C and the full §8-2-1 text.

Registry tally: **12/12 successful, 0 blocked/unresolved**. Supplementary substantive sources: **3 successful**; total useful official sources **15**. Access-method failures do not mean the underlying successfully retrieved document remains blocked.

## 6. Statutory verification limitations

The actual enacted amendments and commencement/transition texts have been inspected, including the full future §1-2 in LEG-004. The old inability to retrieve that provision is resolved for this audit. Historical reports remain unchanged and their original access limitations remain part of the record. A02’s supported narrow source gate is not retroactively broadened into a complete legal certification.

This audit does not certify every consolidated provision, every foreign-business fact pattern or every individual business’s exception eligibility. The full wording of future §1-2 is verified as published in the amending regulation, not claimed already effective in its entirety. The literal text uses turnover during a calendar year; no new comprehensive turnover computation formula, net-profit substitution or VAT-registration test is inferred. Legal-form cross-references are inspected to reject simplistic “all ENK under NOK 50,000” claims. Tax advice for edge cases remains separate.

No material source-access uncertainty prevents consolidation of the current qualified marketing baseline. New public detailed eligibility advice would require separately approved copy, current cross-reference checks and review of the actual business situation.

## 7. Regulatory research questions RB-01 through RB-10

Every answer below is a verified general rule with explicit scope, not individual advice. Statutory text, administrative practical interpretation and technical behavior are distinguished.

### RB-01 — Commencement — VERIFIED

**1 January 2027:** LEG-001 Part I §§3,10,11,13 commence under LEG-002. Issuing structured electronic sales documents to other bookkeeping-obligated businesses is the statutory rule, subject to exceptions and the practical recipient-capability transition. Electronic invoice original-format retention under §13 also begins. LEG-004 approved formats and the removal of the old under-NOK-5-million electronic-availability exception begin. Receipt wording technically commences but LEG-003 §1 allows fulfilment by 1 January 2030; do not claim every buyer must be ready in 2027.

**1 January 2028:** LEG-004 §5-1-2 first paragraph second/third sentences require the bookkeeping buyer’s organisation number always; the MVA suffix applies in the stated buyer situation. §5-2-1 fourth paragraph requires forwarding the sales document to a bookkeeping buyer; parties cannot opt out as before.

**1 January 2030:** general receipt deadline and electronic-bookkeeping duty (§7 fourth paragraph); future receipt exceptions in §§1-1/1-2 apply. The alternative-format agreement transition ends on 31 December 2029. Receipt, digital bookkeeping, original invoice retention and availability of already electronic accounting data are distinct obligations. Sources: LEG-001/002/003; LEG-004 Part II; LEG-005 corresponding headings.

### RB-02 — Scope — VERIFIED

The issuing party is bookkeeping-obligated, the buyer is another bookkeeping-obligated party, and the transaction is a documented sale of goods/services. General consumer invoicing is outside this new B2B rule. LEG-005 describes the practical pre-2030 rule where the buyer has receiving functionality (ELMA/Peppol); LEG-007 introduction specifies ELMA or another equivalent Peppol-approved SMP register. Exceptions, agreed transitional formats and any granted dispensation must be considered separately. Registration and supported document capability are operational evidence; a company’s legal form by itself does not establish the full transaction rule. No statutory ELMA clause is invented: that specificity is attributed to administrative guidance.

### RB-03 — B2B, B2C and B2G — VERIFIED

LEG-001 §10 second paragraph addresses transactions between bookkeeping-obligated parties, not a blanket prohibition on PDF to consumers. All other invoice requirements still apply. REF-003’s Elektronisk faktura og betaling and TECH-003 confirm the separate established public procurement regime (EHF/Peppol BIS invoice/credit note). A01’s municipal example correctly advises checking agreement, references and format; no public-procurement amount/scope threshold is inferred here.

### RB-04 — Formats and transmission — VERIFIED

LEG-004 §5-2-9 new second paragraph approves EHF Fakturering, Peppol BIS Billing, EHF Selvfakturering and Peppol BIS Self-Billing, all version 3.0 or newer. Invoices and credit notes are supported in the relevant technical specifications (TECH-001/004 §§5.6,6 and XML bindings). Self-billing is a distinct relevant transaction process, not a synonym for all invoice sending.

LEG-004 Part II permits the parties to **agree** another electronic invoice format from 1 January 2027 through 31 December 2029. It must still meet LEG-001 §3 nr.3 (structured, suitable for automated accounting processing); LEG-005/006 §5.2 name EDIFACT/E2B as examples. Ordinary PDF is not a qualifying structured invoice. LEG-007’s email heading explains that technically attaching XML to email does not suffice: transfer must be system-to-system directly or via access points, suitable for automated processing. Format and transmission are separate conditions. Do not translate this into a claim that every legal format is exclusively Peppol transport, or that any XML file is valid.

### RB-05 — Small-business exceptions — VERIFIED, bounded to the retrieved text

LEG-004 publishes the full future §1-2, including all paragraphs, not merely a search snippet. Its first paragraph concerns parties required to file under skatteforvaltningsloven §8-2 whose turnover **does not exceed** NOK 50,000 during a calendar year; equality is included. It exempts §§5–9 and §13b, retains documentation under §§10/11 and regulation chapters5/6/8, retains storage under §13 and chapters7/8, exempts electronic receipt, and makes issuing electronic documentation for sales of goods conditional on the invoicing system having that functionality. The issuing sentence literally says “salg av varer”; this report does not silently rewrite it to broaden the exception to every service transaction. Any operational reliance on that distinction needs separate clarification.

If the threshold is exceeded during the calendar year, the first-paragraph exception ends from that time. The provision excludes regnskapsloven §1-2 accounting-obligated parties, those required to file VAT returns under §8-3, and the other parties in skatteforvaltningsforskriften §8-2-1 second paragraph. REF-001 §1-2 expressly includes AS/ASA and conditional ENK accounting obligations; therefore AS is not eligible just because of low turnover, and not every ENK qualifies. REF-002C second paragraph a–j excludes specified companies/partnerships, specified tax categories, spouse allocation, multiple businesses/municipalities, required transport or specified letting/depreciation reporting, accounting-obligated and VAT-registration-obligated taxpayers, and Svalbard taxpayers. These cross-references are not replaced with a simplified form/turnover checkbox.

Calendar-year turnover is the literal reference period, not a rolling VAT-registration period and not profit. No individual application is required when the regulatory exception’s conditions are met (LEG-006 §5.2). The §1-2 receipt sentence is future-effective 2030; the remainder of §1-2 is effective 2027 per LEG-004 Part II. Exemption from §§5–9 includes the digital-bookkeeping provision when that becomes effective, and §13b concerns electronic availability. This is not an exemption from all bookkeeping/documentation/storage duties.

**Scope limit:** turnover computation edge cases and the goods/services wording are not resolved into a product eligibility rule; A01/A02 contain no specific numeric eligibility advice, so these do not create a hold on their qualified general baseline. Preserve the owner-approved threshold omission. Future A03 must address these before detailed public advice.

### RB-06 — Exceptions, transition and dispensations — VERIFIED

LEG-004 §§1-1,1-2,8-13-2,8-14-2 set automatic exceptions with their own scope. LEG-006 §5.2 says no application is needed if their conditions apply, or for qualifying transitional electronic formats. The receipt deadline transition (LEG-003 §1) is distinct from the format-by-agreement transition (LEG-004 Part II). Neither makes ordinary PDF a qualifying electronic format.

Individual dispensation under §10 fourth paragraph requires application and case-specific review (LEG-006 §5.3). Present PDF use normally does not justify it. The guidance gives possible time-limited grounds: documented closure by 30 June 2027; a contract in 2026 for a new bespoke ERP completed including EHF in 2027; or a foreign group’s documented adaptation completing in 2027 (exceptionally longer). These are not automatic entitlements, general cost exceptions or a blanket grace period. No expansion of A01’s generic exception paragraph is required.

### RB-07 — Invoice information and attachments — VERIFIED

LEG-007’s PDF-supplement heading requires all mandatory bookkeeping invoice information in the structured invoice itself; an attachment cannot supply missing mandatory fields instead. Supplementary work/time documentation can be attached if format and systems support it (TECH-004 §7.2.10). A02 already states both. A01’s sample list is illustrative, not a claim that attachments can replace required fields.

### RB-08 — Delivery, acceptance and payment — VERIFIED

TECH-005 §2.1.1 distinguishes transport acknowledgements, which do not decide payload/business processing; §2.1.2 distinguishes business responses (including dispute of technically valid invoices); §2.2 describes optional approval/payment-process information. Technical transmission, technical receipt, business acceptance, rejection and actual settlement are separate events. EHF does not guarantee approval, correct underlying data or payment. A02 already makes this distinction.

### RB-09 — Foreign businesses — VERIFIED; internal routing

LEG-007 foreign-business heading includes foreign branches subject to Norwegian bookkeeping and non-established VAT subjects where Norwegian VAT-return duty creates bookkeeping obligations. Group invoicing has no special exemption even for jointly VAT-registered groups. LEG-006 §5.3 foreign-system dispensation is case-specific. No claim that every foreign company worldwide is covered and no inference about a particular treaty/entity. Keep this in internal/main-project handover unless the owner separately approves international scope.

### RB-10 — Electronic availability — VERIFIED

LEG-004 §7-7 third paragraph replacement and §7-8 first paragraph reference removal, effective 1 January 2027 in Part II, remove the former under-NOK-5-million electronic-availability exception; LEG-005 expressly identifies this. This concerns §13b availability of electronically recorded accounting information/standardized reproduction, not forcing every business to begin electronic bookkeeping in 2027. New §7-7 third paragraph retains electronic availability at least six months after closure. Digital bookkeeping under §7 fourth paragraph starts in 2030, subject to exceptions. Original-format electronic-invoice retention under §13 is yet another obligation beginning 2027.

### Operative statutory text retained for consolidation

The following are exact wording excerpts from official law/regulation (whitespace/paragraph layout normalized). These are statutory quotations, not proposed marketing copy. Administrative Q&A is paraphrased elsewhere.

**LEG-004, full future §1-2 (all three paragraphs):**

```text
§ 1-2.Bokføringspliktige med lav omsetning

Bokføringspliktige som har plikt til å levere skattemelding for formues- og inntektsskatt mv. etter skatteforvaltningsloven § 8-2 og som har omsetning som ikke overstiger 50 000 kroner i løpet av et kalenderår, unntas fra bokføringsloven §§ 5 til 9 og § 13b. Slike bokføringspliktige skal dokumentere transaksjoner mv. i samsvar med bokføringsloven § 10 og § 11 og kapittel 5, 6 og 8 i denne forskrift. Slike bokføringspliktige skal likevel unntas fra kravet bokføringsloven § 10 annet ledd om å motta dokumentasjon for kjøp av varer og tjenester i et elektronisk fakturaformat. Kravet i bokføringsloven § 10 annet ledd om å utstede dokumentasjon for salg av varer i elektronisk fakturaformat, gjelder bare hvis dokumentasjonen utstedes i et faktureringssystem som har slik funksjonalitet. Dokumentasjonen skal oppbevares i samsvar med bokføringsloven § 13 og kapittel 7 og 8 i denne forskrift.

Hvis omsetningen overstiger 50 000 kroner i løpet av kalenderåret, opphører unntaket i første ledd fra det tidspunktet terskelverdien overskrides.

Unntaket i første ledd gjelder ikke bokføringspliktige som er regnskapspliktig etter regnskapsloven § 1-2 eller har plikt til å levere skattemelding for merverdiavgift etter skatteforvaltningsloven § 8-3. Unntaket gjelder heller ikke andre bokføringspliktige som er nevnt i skatteforvaltningsforskriften § 8-2-1 annet ledd.
```

**REF-002C, skatteforvaltningsforskriften §8-2-1 second paragraph (full exclusion list):**

```text
(2) Fritaket i første ledd bokstav c gjelder likevel ikke for
a.selskap som er skattepliktige etter skatteloven § 2-2 første ledd
b.selskap som nevnt i skatteloven § 2-2 annet ledd
c.skattepliktige som omfattes av skatteloven § 2-3, § 14-81 og § 14-82
d.skattepliktige som krever næringsinntekten fordelt med ektefelle etter skatteloven § 2-11
e.skattepliktige som har drevet mer enn en virksomhet i året, eller har drevet virksomhet som er skattepliktig til mer enn en kommune, jf. skatteloven § 3-3
f.skattepliktige som plikter å levere melding om «Drosje og godstransportnæringen»
g.skattepliktige som plikter å levere melding om «Utleie mv. av fast eiendom» sammen med melding om «Avskrivning» som både gjelder næringsvirksomhet og den utleide eiendommen
h.skattepliktige som er regnskapspliktige etter regnskapsloven § 1-2
i.skattepliktige som er registreringspliktige etter merverdiavgiftsloven § 2-1
j.skattepliktige etter svalbardskatteloven.
```

**LEG-001, §10 new second paragraph:**

```text
Dokumentasjon for salg av varer og tjenester til andre bokføringspliktige skal utstedes i elektronisk fakturaformat, jf. § 3 nr. 3. Dokumentasjon for kjøp av varer og tjenester fra andre bokføringspliktige skal tilsvarende mottas i elektronisk fakturaformat.
```

**LEG-004, §5-2-9 new second paragraph:**

```text
Godkjente standarder for elektronisk faktura etter bokføringsloven § 3 nr. 3, er EHF Fakturering, Peppol BIS Billing, EHF Selvfakturering og Peppol BIS Self-Billing, alle i versjon 3.0 eller nyere.
```

**LEG-004, Part II, format commencement/transition and 2028/2030 dates:**

```text
§ 5-2-9 annet ledd trer i kraft 1. januar 2027, med følgende overgangsregel:I perioden 1. januar 2027 til 31. desember 2029 kan partene likevel avtale å bruke et annet elektronisk fakturaformat enn de som er nevnt i § 5-2-9 annet ledd.§ 5-1-2 første ledd annet og tredje punktum og § 5-2-1 fjerde ledd trer i kraft 1. januar 2028.§ 1-1 annet punktum og § 1-2 første ledd tredje punktum trer i kraft 1. januar 2030.
```

**LEG-004, Part II, 2027 exceptions/availability commencement:**

```text
§ 1-1 første punktum, § 1-2 med unntak av første ledd tredje punktum, § 7-7 tredje ledd, § 7-8 første ledd, § 8-13-2 tredje ledd og § 8-14-2 annet ledd trer i kraft 1. januar 2027.
```

**LEG-001, electronic-bookkeeping provision and original-format retention:**

```text
Bokføring skal skje i et elektronisk regnskapssystem, med mindre departementet i forskrift eller enkeltvedtak har bestemt noe annet. Departementet kan i forskrift fastsette nærmere krav til elektroniske regnskapssystemer.

Regnskapsmateriale som nevnt i første ledd nr. 1 til 4 skal oppbevares i Norge i fem år etter regnskapsårets slutt. Regnskapsmateriale som nevnt i første ledd nr. 5 til 8 skal oppbevares i Norge i tre år og seks måneder etter regnskapsårets slutt. Originalt regnskapsmateriale kan erstattes ved overføring av regnskapsinformasjon til andre media hvis muligheten til å etterprøve pliktig regnskapsrapportering i regnskapsmaterialets oppbevaringstid ikke svekkes. Elektronisk faktura, jf. § 3 nr. 3, skal likevel oppbevares i sitt opprinnelige format. Departementet kan i forskrift fastsette nærmere krav til oppbevaringsmedier.
```

**LEG-003 §1 receipt transition:**

```text
Plikten etter bokføringsloven § 10 annet ledd annet punktum jf. endringsloven del I, om at dokumentasjon for kjøp av varer og tjenester fra andre bokføringspliktige skal mottas i elektronisk fakturaformat, må oppfylles innen 1. januar 2030.
```

REF-001 §1-2 first paragraph items1/2 expressly enumerate aksjeselskaper/allmennaksjeselskaper; item11 covers ENK above its accounting-obligation asset/employee conditions, with second/third paragraphs governing the two-year test. The §1-2 exception excludes all accounting-obligated parties, rather than merely excluding firms of some size. REF-002C exclusions are reproduced to preserve the additional conditions; no exhaustive independent advice on every tax-law category referred to by that list is asserted.


## 8. Production route inventory

Observed unauthenticated production HTML on the audit date; no inference from Git push. The production sitemap returned HTTP 200 with 47 unique routes: 5 fixed pages + 18 SEO landings + 5 category pages + 19 articles. Each of those 47 URLs was fetched and returned HTTP 200. A02 is a separate HTTP-404 probe and is not one of those 47. The accepted local collection includes 20 articles and therefore generates 48 sitemap entries if released unchanged. This expected local/production difference is not evidence A02 has been published.

| Target | Actual URL | HTTP | Observation UTC | HTML SHA-256 |
| --- | --- | --- | --- | --- |
| AUD-01 | https://www.jobbleder.no/blogg/nye-krav-til-e-fakturering-2027 | 200 | 2026-12-03T17:49:41.018Z | c7151e650259b0077977a36f56eb74e068e70f716cefc78e966883a1c4473bfc |
| AUD-02 | https://www.jobbleder.no/ehf-faktura | 200 | 2026-12-03T17:49:40.738Z | 0e7fe6edbc8b541aa0bb23d507cb9ced3ff096e2fbc3cf0083066d54d6a9b833 |
| AUD-03 | https://www.jobbleder.no/ | 200 | 2026-12-03T17:49:40.752Z | f8ee6d4f1998586799929a0dd582ccc14f11bdb6e4a34468b12d61f25285113f |
| AUD-04 | https://www.jobbleder.no/fakturaprogram-gratis | 200 | 2026-12-03T17:49:41.102Z | c71bc33e62ffb7697c39b3c9c30679cdb747f2c6e283900b8618dd2ede0eebf4 |
| AUD-05 | https://www.jobbleder.no/faktura-krav | 200 | 2026-12-03T17:49:41.384Z | 0811e7ca0f69be5814beccf907ef730ccd817fa84963c9e8ec247d16715c6f34 |
| AUD-06 | https://www.jobbleder.no/lage-faktura | 200 | 2026-12-03T17:49:41.390Z | ed170cdff350745127bea85071fbfade638c65b2c11b476dd8c35459bad9a5bb |
| AUD-07 | https://www.jobbleder.no/instruksjoner | 200 | 2026-12-03T17:49:41.620Z | 0abf57771c983c55740d71659237ac9c94f2e50f22cd955e70e18b2db45ddb72 |
| AUD-08 | https://www.jobbleder.no/blogg/gratis-fakturaprogram-handverkere | 200 | 2026-12-03T17:49:41.728Z | ea66f7547d05eabccd1ba964510e85daacff02f577d475eb0e7944abd82eeb9d |
| AUD-09 | https://www.jobbleder.no/blogg/innhold-i-faktura | 200 | 2026-12-03T17:49:41.745Z | f0b1a507a8ef24cd16f2ab34d743954144a6d7ff188ea83c80c56927ae965c0f |
| AUD-10 | https://www.jobbleder.no/blogg/hvordan-lage-gratis-faktura | 200 | 2026-12-03T17:49:42.348Z | b92d5ed3fce9bf999f27171d2b0533363ac57e67c16f6f077acc7e32a73975ae |
| AUD-11 | https://www.jobbleder.no/blogg/timeliste-og-faktura | 200 | 2026-12-03T17:49:42.385Z | cbb579a9bd5cd4b076fe7710cbf61da287bb523b84249631417d1113f1562913 |
| AUD-12 | https://www.jobbleder.no/blogg/nar-sende-faktura | 200 | 2026-12-03T17:49:42.121Z | 6b28f7d35ee387e71f6156c2cd656c678dd57967a121bf078ca2bce8ecd595bf |
| AUD-13 | https://www.jobbleder.no/blogg/hva-er-ehf-faktura | 404 | 2026-12-03T17:49:43.888Z | b1de06f1c86fe14f6ad079c29cf7c13e160cebd6cd18fa059d2d21a5c884c58c |

All additional sitemap route observations, timestamps and digests appear in §11. Production sitemap SHA-256: `cfab08112f3da44dd3998c0d1119d80217f4737638e2b4f5ffb133c88486294d`.

The local comparison uses the existing accepted production-build HTML under `.next/server/app`, not a fresh production fetch or a new build. Relevant active source modules and route dispatch were inspected as well. These are distinct evidence types. The text extractor preserves source order, strips scripts/styles and collapses whitespace; apparent concatenation at element boundaries is an extraction artifact. FAQ details/answers present in server HTML were inspected even when disclosure is initially closed. No claim of new visual/device or authenticated feature testing is made.

## 9. R04 deployment verification

**CONFIRMED DEPLOYED**, based on exact production wording and link observations, not owner push alone. All 10/10 accepted changes and 8/8 approved new link labels/destinations are present.

| Record | Route | Exact approved wording present | Approved wording |
| --- | --- | --- | --- |
| EHF05-001 | /blogg/hvordan-lage-gratis-faktura | YES | Lær hvordan du kan lage en profesjonell faktura gratis på nett, uten å installere et program. Du kan laste ned den ferdige fakturaen som PDF. |
| EHF05-002 | /blogg/nar-sende-faktura | YES | Vil du lage faktura raskere og få bedre oversikt? Prøv Jobbleder gratis. |
| EHF05-003 | /instruksjoner | YES | Velg Lagre for å lagre dokumentet, eller Generer når du vil lage PDF. Last ned filen og send den selv til kunden når PDF er et egnet fakturaformat. Kontroller hvilke krav som gjelder for kunden og salget. |
| EHF05-004 | /fakturaprogram-gratis | YES | En vanlig PDF er ikke det samme som en strukturert elektronisk faktura. Vi jobber med å gjøre EHF-fakturering til en naturlig del av Jobbleder. Funksjonaliteten er under utvikling og er foreløpig ikke tilgjengelig. |
| EHF05-005 | /faktura-krav | YES | Krav til opplysningene i fakturaen må skilles fra krav til fakturaformatet. Fra 1. januar 2027 innføres nye krav til elektronisk fakturering mellom bokføringspliktige virksomheter, med overgangsregler og unntak. En vanlig PDF er ikke en strukturert elektronisk faktura. |
| EHF05-006 | /lage-faktura | YES | PDF kan brukes i situasjoner der det ikke gjelder krav om strukturert elektronisk fakturering, forutsatt at øvrige fakturakrav er oppfylt. Kontroller hvilke krav som gjelder for kunden før du velger fakturaformat. |
| EHF05-007 | /blogg/gratis-fakturaprogram-handverkere | YES | I dagens Jobbleder kan du opprette et ubegrenset antall fakturaer gratis og laste dem ned som PDF med Jobbleder-vannmerke. Du sender filen selv til kunden. EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder. |
| EHF05-008 | /blogg/innhold-i-faktura | YES | Opplysningene i fakturaen og formatet den sendes i er to forskjellige spørsmål. En vanlig PDF er ikke en strukturert elektronisk faktura. De nye kravene til elektronisk fakturering har overgangsregler og unntak. |
| EHF05-009 | /blogg/hvordan-lage-gratis-faktura | YES | PDF kan fortsatt brukes når det ikke gjelder krav om strukturert elektronisk fakturering, forutsatt at øvrige fakturakrav er oppfylt. EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder. |
| EHF05-010 | /blogg/timeliste-og-faktura | YES | Et kontrollert fakturagrunnlag er nyttig uansett hvilket format fakturaen skal sendes i. Jobbleder forbereder støtte for EHF-fakturering. Funksjonaliteten er under utvikling og er foreløpig ikke tilgjengelig. |

| Route | Exact link label | Observed href | Occurrences |
| --- | --- | --- | --- |
| /fakturaprogram-gratis | Les om fakturaformat og de nye kravene | /blogg/nye-krav-til-e-fakturering-2027 | 1 |
| /fakturaprogram-gratis | Se hva vi forbereder innen EHF | /ehf-faktura | 1 |
| /faktura-krav | Les om elektronisk fakturering, overgangsregler og unntak | /blogg/nye-krav-til-e-fakturering-2027 | 1 |
| /lage-faktura | Se når PDF og elektronisk faktura er aktuelle | /blogg/nye-krav-til-e-fakturering-2027 | 1 |
| /blogg/gratis-fakturaprogram-handverkere | Les om EHF-støtten vi forbereder | /ehf-faktura | 1 |
| /blogg/innhold-i-faktura | Les om de nye kravene til elektronisk fakturering | /blogg/nye-krav-til-e-fakturering-2027 | 1 |
| /blogg/hvordan-lage-gratis-faktura | Undersøk hvilke fakturakrav som gjelder fra 2027 | /blogg/nye-krav-til-e-fakturering-2027 | 1 |
| /blogg/timeliste-og-faktura | Se hvordan EHF er planlagt inn i arbeidsflyten | /ehf-faktura | 1 |

For EHF05-004, the original product-benefit paragraph is still present before the new separate qualification: “Samle opplysningene i en faktura og last ned dokumentet som PDF. Du fyller inn detaljene, og kan kontrollere innholdet før du oppretter fakturaen.” Both contextual links are present after the requirements link. No production keyboard/focus regression test was performed in this read-only regulatory audit; previous local acceptance evidence remains historical.

## 10. Mandatory audit targets AUD-01 through AUD-13

**13/13 audited:** 12 production/source comparisons plus one accepted local/unpublished article. Complete main text, active content records/components, metadata, FAQ and JSON-LD were checked for the requested legal/product claims. Source selection follows actual route dispatch, not every dormant content field.

| Target / route | Active source | Findings |
| --- | --- | --- |
| AUD-01 /blogg/nye-krav-til-e-fakturering-2027 | content/blogPosts.ts id=19; app/blogg/[slug]/page.tsx | REG-AUD-001, REG-AUD-002, REG-AUD-003, REG-AUD-004, REG-AUD-005, REG-AUD-020, REG-AUD-021, REG-AUD-022, REG-AUD-026 |
| AUD-02 /ehf-faktura | content/ehfProduct.ts; components/product/ehf/EhfProductPage.tsx; app/(seo)/[slug]/page.tsx | REG-AUD-006, REG-AUD-027 |
| AUD-03 / | app/page.tsx; app/layout.tsx; components/home/Homepage.tsx; components/home/EhfAnnouncement.tsx | REG-AUD-007 |
| AUD-04 /fakturaprogram-gratis | content/invoiceProduct.ts; components/product/invoice/InvoiceProductPage.tsx, InvoiceShowcase.tsx, PlanComparison.tsx, ProductFAQ.tsx; content/seoPages.ts metadata | REG-AUD-008 |
| AUD-05 /faktura-krav | content/seoPages.ts slug=faktura-krav; components/product/invoice/InvoiceRequirementsPage.tsx | REG-AUD-009, REG-AUD-019 |
| AUD-06 /lage-faktura | components/product/invoice/InvoiceGuidePage.tsx; content/seoPages.ts slug=lage-faktura | REG-AUD-010 |
| AUD-07 /instruksjoner | app/instruksjoner/page.tsx; components/instructions/InstructionsHub.tsx; content/instructionGuides.ts; active fallback content/instructionContent.ts | REG-AUD-011 |
| AUD-08 /blogg/gratis-fakturaprogram-handverkere | content/blogPosts.ts id=3; shared blog renderer | REG-AUD-012 |
| AUD-09 /blogg/innhold-i-faktura | content/blogPosts.ts id=5; shared blog renderer | REG-AUD-013 |
| AUD-10 /blogg/hvordan-lage-gratis-faktura | content/blogPosts.ts id=8; shared blog renderer | REG-AUD-014 |
| AUD-11 /blogg/timeliste-og-faktura | content/blogPosts.ts id=12; shared blog renderer | REG-AUD-015 |
| AUD-12 /blogg/nar-sende-faktura | content/blogPosts.ts id=14; shared blog renderer | REG-AUD-016 |
| AUD-13 /blogg/hva-er-ehf-faktura | content/ehfA02.ts id=20; shared blog renderer; accepted A02 report | REG-AUD-017, REG-AUD-018, REG-AUD-023, REG-AUD-024, REG-AUD-025 |

### Content and structured-data comparison

| Target | Main body before related articles | Title/canonical | Metadata | Schema types | FAQ / date |
| --- | --- | --- | --- | --- | --- |
| AUD-01 | MATCH | MATCH | MATCH excluding generated OG cache token | Organization, WebSite, Article | 2026-12-02 |
| AUD-02 | MATCH | MATCH | MATCH excluding generated OG cache token | Organization, WebSite, FAQPage | 8 FAQ, same FAQPage data |
| AUD-03 | MATCH | MATCH | MATCH excluding generated OG cache token | Organization, WebSite | No EHF FAQ schema |
| AUD-04 | MATCH | MATCH | MATCH excluding generated OG cache token | Organization, WebSite, FAQPage | 8 visible FAQ; no FAQPage |
| AUD-05 | MATCH | MATCH | MATCH excluding generated OG cache token | Organization, WebSite, FAQPage | 3 FAQ; FAQPage |
| AUD-06 | MATCH | MATCH | MATCH excluding generated OG cache token | Organization, WebSite, FAQPage | 3 FAQ; FAQPage |
| AUD-07 | MATCH | MATCH | MATCH excluding generated OG cache token | Organization, WebSite | No EHF FAQ schema |
| AUD-08 | MATCH | MATCH | MATCH excluding generated OG cache token | Organization, WebSite, Article | 2025-04-22 |
| AUD-09 | MATCH | MATCH | MATCH excluding generated OG cache token | Organization, WebSite, Article | 2025-04-23 |
| AUD-10 | MATCH | MATCH | MATCH excluding generated OG cache token | Organization, WebSite, Article | 2025-07-23 |
| AUD-11 | MATCH | MATCH | MATCH excluding generated OG cache token | Organization, WebSite, Article | 2026-02-15 |
| AUD-12 | MATCH | MATCH | MATCH excluding generated OG cache token | Organization, WebSite, Article | 2026-02-28 |
| AUD-13 | Local accepted only; production404 | Local identity retained | Local only | Organization, WebSite, Article | 2026-12-03 |

All AUD-01–12 title, description, canonical and JSON-LD objects match local rendered values. The sole metadata serialization difference is the generated Open Graph image query token; normalized image paths and other values match. No legal metadata difference was observed. AUD-01/08/09/10/12 have local A02-related-card insertion/reordering; article body is identical before “Relaterte artikler”. The other seven complete main texts match exactly after whitespace normalization. These expected accepted-local-A02 effects are documented, not deployed by this audit.

AUD-01 metadata is a general 2027 reform description, not a claim that all PDF/ENK invoices are prohibited. Its Article date remains 2026-12-02. FAQ recipient wording shares REG-AUD-002’s qualification opportunity. Official source list and disclaimer are retained. AUD-02’s eight FAQPage answers match its visible FAQ and retain unavailable EHF/no full accounting-system claims. AUD-03’s Organization/WebSite schema contains no launch or EHF-entitlement statement. AUD-04 uses visible PDF/branding FAQ without FAQPage JSON-LD. AUD-05/06 generic FAQPage answers match visible content and introduce no EHF availability claim. AUD-07 contains manual-send guidance, no EHF FAQ schema, and clearly distinguishes Premium branding. AUD-08–12 Article descriptions and dates remain aligned with their summaries; the R04 timing CTA no longer implies sending through Jobbleder. AUD-13 has eight ordinary heading/paragraph FAQs, no FAQPage schema, and a local preparation date 2026-12-03 that must be reconciled with the eventual owner-approved publication date.

### Exact observed metadata inventory

| Target | HTML title | Meta description | Canonical |
| --- | --- | --- | --- |
| AUD-01 | Nye krav til e-fakturering fra 2027 \| Jobbleder | Fra 1. januar 2027 gjelder nye krav til elektronisk fakturering mellom bedrifter. Se hva reglene betyr for håndverkere, ENK og små bedrifter. | https://www.jobbleder.no/blogg/nye-krav-til-e-fakturering-2027 |
| AUD-02 | EHF-faktura for håndverkere og små bedrifter \| Jobbleder | Jobbleder forbereder EHF-fakturering for håndverkere og små bedrifter. Samle kunder, prosjekter, timelister og fakturaer på ett sted. | https://www.jobbleder.no/ehf-faktura |
| AUD-03 | Jobbleder – Faktura, kontrakt, timeliste og tilbud på minutter | Lag faktura, kontrakt, timeliste og tilbud enkelt i nettleseren. Jobbleder er laget for håndverkere og små bedrifter. | https://www.jobbleder.no |
| AUD-04 | Fakturaprogram gratis – lag faktura enkelt i Norge \| Jobbleder | Fakturaprogram gratis for håndverkere og små bedrifter. Lag faktura raskt i nettleseren og last ned som PDF. | https://www.jobbleder.no/fakturaprogram-gratis |
| AUD-05 | Faktura krav – hva må en faktura inneholde? \| Jobbleder | Lær hvilke opplysninger en faktura bør inneholde og hvordan du lager en ryddig faktura for kunder i Norge. | https://www.jobbleder.no/faktura-krav |
| AUD-06 | Lage faktura – hvordan skrive en faktura enkelt \| Jobbleder | Lær hvordan du lager en faktura enkelt og riktig. Jobbleder gjør det raskt å opprette faktura i nettleseren. | https://www.jobbleder.no/lage-faktura |
| AUD-07 | Instruksjoner for Jobbleder \| Jobbleder | Lær hvordan du bruker Jobbleder til å opprette faktura, tilbud, timelister og kontrakter, registrere arbeidsøkter og holde oversikt over prosjekter, kunder og rapporter. | https://www.jobbleder.no/instruksjoner |
| AUD-08 | Gratis fakturaprogram for håndverkere – enkelt og nettbasert \| Jobbleder | Opprett faktura raskt med et gratis fakturaprogram for håndverkere. Enkel løsning direkte i nettleseren. | https://www.jobbleder.no/blogg/gratis-fakturaprogram-handverkere |
| AUD-09 | Hva skal en faktura inneholde? En enkel oversikt \| Jobbleder | Se hva en faktura bør inneholde, og hvordan du lager en tydelig og profesjonell faktura for kunder i Norge. | https://www.jobbleder.no/blogg/innhold-i-faktura |
| AUD-10 | Hvordan lage en faktura gratis på nett \| Jobbleder | Slik lager du en profesjonell faktura gratis på nett. Enkel oversikt over hva en faktura bør inneholde og hvordan du kommer i gang. | https://www.jobbleder.no/blogg/hvordan-lage-gratis-faktura |
| AUD-11 | Timeliste og faktura – slik henger de sammen \| Jobbleder | Slik bruker du timeliste som grunnlag for tydeligere og enklere fakturaarbeid. | https://www.jobbleder.no/blogg/timeliste-og-faktura |
| AUD-12 | Når bør du sende faktura for raskere betaling? \| Jobbleder | Lær hvorfor timing er viktig når du sender faktura, og hvordan gode rutiner kan gi raskere betaling. | https://www.jobbleder.no/blogg/nar-sende-faktura |
| AUD-13 | Hva er EHF-faktura? En enkel forklaring \| Jobbleder | Hva er en EHF-faktura, hvordan fungerer den, og hva skiller EHF fra PDF? En enkel guide for håndverkere og små bedrifter. | https://www.jobbleder.no/blogg/hva-er-ehf-faktura |

## 11. Additional site-wide findings

Searched active `app`, `components`, and `content` for EHF, Peppol, electronic invoice variants, PDF, bookkeeping, mandatory/legal terms, 2027/2028/2030, both 50,000 forms, transition, exception, dispensation, sending, free and unlimited invoicing. Also screened every remaining sitemap route’s actual production main text, metadata and schema for material product/regulatory statements. **35 additional public routes identified and retrieved**, distinct from the 12 published mandatory targets. Some have only listing/shared-card claims or no material EHF claim; the count is not a count of defects.

| ID / route | Active source / scope | Current conclusion | HTTP / retrieved UTC | HTML SHA-256 |
| --- | --- | --- | --- | --- |
| ADD-01 /blogg | app/blogg/page.tsx or app/blogg/kategori/[category]/page.tsx; content/blogPosts.ts | Listing summaries, including general A01 reform summary; no A02 on production | 200 / 2026-12-03T17:54:16.656Z | 363e8dc4a3841d16dfdbd92fe5e4f265f98e54c4f49e528fd1eadcac6196c5c6 |
| ADD-02 /om-oss | app/om-oss/page.tsx | No independent material EHF legal/availability claim | 200 / 2026-12-03T17:54:16.666Z | eabfc82f94f5a3de796a10076535be4b01bca30953e0731a046e2cfad0460f59 |
| ADD-03 /kontakt | app/kontakt/page.tsx | No independent material EHF legal/availability claim | 200 / 2026-12-03T17:54:16.664Z | abc183c0b4bd112831a77d03445a4e1c1fa3780551d4750049c2ef7c55505023 |
| ADD-04 /timeliste-mal | content/seoPages.ts and dedicated timelist renderer selected by app/(seo)/[slug]/page.tsx | Protected PDF/time-document workflow; no material regulatory error | 200 / 2026-12-03T17:54:17.011Z | a0535216125698bb8f63becf4d275d67c4f367317278c47f020ef9feeb1fb9e5 |
| ADD-05 /timeliste-mal-pdf | content/seoPages.ts and dedicated timelist renderer selected by app/(seo)/[slug]/page.tsx | Protected PDF/time-document workflow; no material regulatory error | 200 / 2026-12-03T17:54:17.002Z | 2b9760256be15ddb856a6ca9add9b4e7dfdb452fa2c2b5b019b3e441e137a236 |
| ADD-06 /timeliste-uke | content/seoPages.ts and dedicated timelist renderer selected by app/(seo)/[slug]/page.tsx | Protected PDF/time-document workflow; no material regulatory error | 200 / 2026-12-03T17:54:17.028Z | 9a6d8c7dff6f70456b4b4450eb8a0cb8b87dd4e3d3f1cc8cbed18360a018928e |
| ADD-07 /timeliste-ansatt | content/seoPages.ts and dedicated timelist renderer selected by app/(seo)/[slug]/page.tsx | Protected PDF/time-document workflow; no material regulatory error | 200 / 2026-12-03T17:54:17.377Z | d033e0b2aa7e5fc19d56b8bb626ea8484ea35c38b83c941b126612fa1bd9137f |
| ADD-08 /timeliste-prosjekt | content/seoPages.ts and dedicated timelist renderer selected by app/(seo)/[slug]/page.tsx | Protected PDF/time-document workflow; no material regulatory error | 200 / 2026-12-03T17:54:17.381Z | 455b96e19af131612e1b3072d6e274be57e128d61356c3a6520e0c4f0fd9bbcf |
| ADD-09 /tilbud-mal | content/seoPages.ts and dedicated offer renderer selected by app/(seo)/[slug]/page.tsx | Current PDF/document workflow or practical requirements; no current EHF sending/compliance guarantee | 200 / 2026-12-03T17:54:17.371Z | f5b359353d627d8f78e56f1f7ef7bcd3c44c8dabcac3bfd01cc94c381edb094d |
| ADD-10 /lage-tilbud | content/seoPages.ts and dedicated offer renderer selected by app/(seo)/[slug]/page.tsx | Current PDF/document workflow or practical requirements; no current EHF sending/compliance guarantee | 200 / 2026-12-03T17:54:17.726Z | 9d2590e048be1fe15c419dc605aac03a54df3907d6326431273a8b7ac030f4a2 |
| ADD-11 /tilbud-eksempel | content/seoPages.ts and dedicated offer renderer selected by app/(seo)/[slug]/page.tsx | Current PDF/document workflow or practical requirements; no current EHF sending/compliance guarantee | 200 / 2026-12-03T17:54:17.609Z | b0e3d45484cdd15ae235ed7b4614c667e7d6ea57991c8e1649003be0a557ba67 |
| ADD-12 /hvordan-folge-opp-tilbud | content/seoPages.ts and dedicated offer renderer selected by app/(seo)/[slug]/page.tsx | Current PDF/document workflow or practical requirements; no current EHF sending/compliance guarantee | 200 / 2026-12-03T17:54:17.730Z | 86015afd2e92f5c3bbbcb9035cd5514df76f182ead41776955f7171c9d29f05d |
| ADD-13 /faktura-eksempel | content/seoPages.ts and dedicated invoice renderer selected by app/(seo)/[slug]/page.tsx | Current PDF/document workflow or practical requirements; no current EHF sending/compliance guarantee | 200 / 2026-12-03T17:54:18.288Z | 76edb946b5c0bc2e26a4e9709f0b5aa8167118c95b121fe2ded6820cbeb1e2ac |
| ADD-14 /kontrakt-mal | content/seoPages.ts and dedicated contract renderer selected by app/(seo)/[slug]/page.tsx | Current PDF/document workflow or practical requirements; no current EHF sending/compliance guarantee | 200 / 2026-12-03T17:54:18.081Z | 563425bdbd8019d07fade7a6b08f35843676a5b4053f62435f6e11b4a77d33fa |
| ADD-15 /kontrakt-handverker | content/seoPages.ts and dedicated contract renderer selected by app/(seo)/[slug]/page.tsx | Current PDF/document workflow or practical requirements; no current EHF sending/compliance guarantee | 200 / 2026-12-03T17:54:18.093Z | 8e97f3e0fd41c72fd1e4922fb4a63e115ee0b229e74f1ee216c4a3bae179de80 |
| ADD-16 /kontrakt-eksempel | content/seoPages.ts and dedicated contract renderer selected by app/(seo)/[slug]/page.tsx | Current PDF/document workflow or practical requirements; no current EHF sending/compliance guarantee | 200 / 2026-12-03T17:54:18.622Z | 38f44c0aa77a2ad608305ab0130119ddf6510d663d4fab1b2c7f1e0817299760 |
| ADD-17 /hva-skal-en-kontrakt-inneholde | content/seoPages.ts and dedicated contract renderer selected by app/(seo)/[slug]/page.tsx | Current PDF/document workflow or practical requirements; no current EHF sending/compliance guarantee | 200 / 2026-12-03T17:54:18.642Z | f213f813b06528e977306eb562c565cdbd83e81234bac39c9e01e360d4d6dc74 |
| ADD-18 /blogg/kategori/timeliste | app/blogg/page.tsx or app/blogg/kategori/[category]/page.tsx; content/blogPosts.ts | Listing summaries, including general A01 reform summary; no A02 on production | 200 / 2026-12-03T17:54:18.626Z | 0bd783af19d8c464feae3524b5556a3d60c4191c288cf4f06a8557a1f7bcee97 |
| ADD-19 /blogg/kategori/faktura | app/blogg/page.tsx or app/blogg/kategori/[category]/page.tsx; content/blogPosts.ts | Listing summaries, including general A01 reform summary; no A02 on production | 200 / 2026-12-03T17:54:18.968Z | cc8208d6380cc5a770ff31cbac70f386accd29dfeeaf30d6bcb9037edccefdbf |
| ADD-20 /blogg/kategori/tilbud | app/blogg/page.tsx or app/blogg/kategori/[category]/page.tsx; content/blogPosts.ts | Listing summaries, including general A01 reform summary; no A02 on production | 200 / 2026-12-03T17:54:18.984Z | fe87236553007bade4c6d0062f6b50803438fab9e43dcbd3708c9195c63813d0 |
| ADD-21 /blogg/kategori/kontrakt | app/blogg/page.tsx or app/blogg/kategori/[category]/page.tsx; content/blogPosts.ts | Listing summaries, including general A01 reform summary; no A02 on production | 200 / 2026-12-03T17:54:18.978Z | 8c69c261fbd8049d84348246f85247dd145c166676f81d1c9f77081417e16bcd |
| ADD-22 /blogg/kategori/oversikt | app/blogg/page.tsx or app/blogg/kategori/[category]/page.tsx; content/blogPosts.ts | Listing summaries, including general A01 reform summary; no A02 on production | 200 / 2026-12-03T17:54:19.333Z | 7ae78302deee6b36d2991da474930e3b6d415c5fdb52015d318ace0eb72985f7 |
| ADD-23 /blogg/gratis-timeliste-mal | content/blogPosts.ts id=9; shared article renderer | Protected current time-documentation/PDF/conversion content; no EHF misrepresentation | 200 / 2026-12-03T17:54:19.318Z | 5bb0b4f536d8e23fa2d990a3bb9566f39521a35072f766e254e906d90d0fde04 |
| ADD-24 /blogg/lage-tilbud-byggebransjen | content/blogPosts.ts id=1; shared article renderer | Current document/PDF/manual-conversion or practical invoice advice; shared A01 cards are not new availability claims | 200 / 2026-12-03T17:54:19.339Z | d23faa68b3cdd0b4445f9162a1b7dc5f70cd72f04afb239e7aeef43970bbf816 |
| ADD-25 /blogg/feil-med-tilbud | content/blogPosts.ts id=6; shared article renderer | Current document/PDF/manual-conversion or practical invoice advice; shared A01 cards are not new availability claims | 200 / 2026-12-03T17:54:19.702Z | a7e3bb2c75b9054aa617585534114a4a320e388142745558c7792b47ddac9636 |
| ADD-26 /blogg/effektiv-timeliste | content/blogPosts.ts id=7; shared article renderer | Protected current time-documentation/PDF/conversion content; no EHF misrepresentation | 200 / 2026-12-03T17:54:19.682Z | 859e0081d8f2a378aa13313bd2449bba7033f0da9f29f4dd2662f9ba19c8b892 |
| ADD-27 /blogg/lage-tilbudsdokument | content/blogPosts.ts id=10; shared article renderer | Current document/PDF/manual-conversion or practical invoice advice; shared A01 cards are not new availability claims | 200 / 2026-12-03T17:54:19.669Z | d79b33cfcfe035ef50fb7949895bbf530772608355b805c9931c4d52be8f6409 |
| ADD-28 /blogg/forskjell-faktura-tilbud-timeliste | content/blogPosts.ts id=2; shared article renderer | Protected current time-documentation/PDF/conversion content; no EHF misrepresentation | 200 / 2026-12-03T17:54:20.038Z | d598e2d88927b0788f2e632c0b87a53fce47775886b53dd53f2f43ade303c998 |
| ADD-29 /blogg/folle-opp-tilbud | content/blogPosts.ts id=4; shared article renderer | Current document/PDF/manual-conversion or practical invoice advice; shared A01 cards are not new availability claims | 200 / 2026-12-03T17:54:20.047Z | 8c5fc5bbd17a6504d7c29cd05f08550872485ff14c64d001ad9beb93d4a4b78a |
| ADD-30 /blogg/timeliste-for-handverkere | content/blogPosts.ts id=11; shared article renderer | Protected current time-documentation/PDF/conversion content; no EHF misrepresentation | 200 / 2026-12-03T17:54:20.041Z | 42a13305d6269c38838ad43631c8604f636c4e4511f9b83ca56d68799163b570 |
| ADD-31 /blogg/faktura-eksempel-sma-bedrifter | content/blogPosts.ts id=13; shared article renderer | Current document/PDF/manual-conversion or practical invoice advice; shared A01 cards are not new availability claims | 200 / 2026-12-03T17:54:20.600Z | 3ed918f14f816c59179cb55f2bd686fffd9e1f9e7221c0439f501e336d5ab0a9 |
| ADD-32 /blogg/tilbud-eller-pristilbud | content/blogPosts.ts id=15; shared article renderer | Current document/PDF/manual-conversion or practical invoice advice; shared A01 cards are not new availability claims | 200 / 2026-12-03T17:54:20.384Z | f66b439d784b61fbc9b6efef232ed64fee56b1b32543efa89b4b367d5a104ca5 |
| ADD-33 /blogg/tilbud-vs-kontrakt | content/blogPosts.ts id=16; shared article renderer | Current document/PDF/manual-conversion or practical invoice advice; shared A01 cards are not new availability claims | 200 / 2026-12-03T17:54:20.410Z | 8f063742df56be292dc53338e9e85d98f2333926d00a2f911cd6993923468e2e |
| ADD-34 /blogg/nar-trenger-du-kontrakt | content/blogPosts.ts id=17; shared article renderer | Current document/PDF/manual-conversion or practical invoice advice; shared A01 cards are not new availability claims | 200 / 2026-12-03T17:54:20.971Z | b0e1543d4add4601f8f2df1ca4265b9e8214419280d76198b7edbc3a014774da |
| ADD-35 /blogg/fra-tilbud-til-kontrakt-og-faktura | content/blogPosts.ts id=18; shared article renderer | Current document/PDF/manual-conversion or practical invoice advice; shared A01 cards are not new availability claims | 200 / 2026-12-03T17:54:20.974Z | b0aba384c3de5bd2fd7c75dc8084d5b90365bb0581bbf217293ec1d888e811d3 |

REG-AUD-028 records the additional-route outcome with exact representative current invoice-product wording. Shared navigation, related cards and root Organization/WebSite schema were distinguished from each page’s own claims. `components/Hero.tsx`, `components/Features.tsx` and `components/HowItWorks.tsx` contain legacy “send” wording but are not imported by the active homepage (`app/page.tsx` → `components/home/Homepage.tsx`); they are not public-content UPDATE findings. Historical reports, evidence fixtures, media-manifest numeric matches and unused generic SEO body fields bypassed by dedicated components were excluded as direct visible claims. No cleanup is recommended.

Product safeguards: observed current PDF creation/download, unlimited Free with watermark, user-manual distribution, and Premium branding remain consistent. No observed active claim promises current EHF send/receive, EHF pricing/entitlement, launch date, access-point certification, automatic payment, guaranteed compliance or full accounting-system functionality. This checks communication against the accepted baseline, not authenticated application behavior.

## 12. Complete regulatory finding register

One classification and severity per stable finding. All findings have verified evidence for the stated bounded conclusion; DEFER is a routing decision, not a claim the source is inaccessible. Production text is identical unless expressly marked local-only. KEEP requires no approval because no change is requested; every proposed implementation requires separate owner authorization.

### REG-AUD-001 — KEEP — P3

- Audit target: AUD-01. Public route: https://www.jobbleder.no/blogg/nye-krav-til-e-fakturering-2027.
- Source: `content/blogPosts.ts:171`. Exact selector/location: id=19; summary; sections Kort fortalt / Hva endres i 2030?.
- Exact existing Norwegian wording: “Fra 1. januar 2030 innføres det også krav om å kunne motta elektroniske fakturaer for virksomheter som omfattes av regelverket.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-001/002/003/004/005 — Part I §§ 7,10; LEG-002 commencement list; LEG-003 §1; LEG-004 Part II.
- Verification: VERIFIED at the scope stated.
- Assessment: Issuing in 2027 and receipt/digital bookkeeping in 2030 remain correctly distinguished. The summary is general and qualified in the body; no universal EHF-only claim.
- Proposed action: Preserve dates, title, summary, metadata, Article description and publication date.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-002 — UPDATE — P1

- Audit target: AUD-01. Public route: https://www.jobbleder.no/blogg/nye-krav-til-e-fakturering-2027.
- Source: `content/blogPosts.ts:82`. Exact selector/location: id=19; Kort fortalt explanatory paragraph; reconcile list item, example 2/3, customer table, recipient section and first FAQ.
- Exact existing Norwegian wording: “Frem til 1. januar 2030 gjelder plikten til å sende elektronisk faktura i praksis bare når mottakeren har funksjonalitet til å motta slike fakturaer. Dersom kunden ikke kan motta elektroniske fakturaer, kan andre fakturaformater fortsatt være aktuelle, forutsatt at øvrige krav er oppfylt.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-005/007 — LEG-005 Krav til elektronisk fakturering; LEG-007 Innledning.
- Verification: VERIFIED at the scope stated.
- Assessment: Capability is a supported shorthand, but the newer guidance specifies registration in ELMA or another Peppol-approved SMP. Naming the test would avoid treating a customer assertion of capability as sufficient. This is an administrative interpretation of the practical transition, not added statutory wording.
- Proposed action: Add the precise registration qualification once and make dependent wording consistent; retain exceptions and alternative-format transition.
- Exact proposed Bokmål text: “Frem til 1. januar 2030 gjelder sendeplikten i praksis når den bokføringspliktige mottakeren er registrert for mottak i ELMA eller et annet SMP-register som er godkjent av Peppol-nettverket. Overgangsregler og unntak kan ha betydning for hvilke krav som gjelder.”
- Recommended phase: Owner-approved A01 consolidation before R05.
- Owner approval: Yes; Package B.

### REG-AUD-003 — UPDATE — P1

- Audit target: AUD-01. Public route: https://www.jobbleder.no/blogg/nye-krav-til-e-fakturering-2027.
- Source: `content/blogPosts.ts:106`. Exact selector/location: id=19; Hva er EHF-faktura? final paragraph.
- Exact existing Norwegian wording: “I overgangsperioden frem til 1. januar 2030 kan også andre strukturerte elektroniske fakturaformater benyttes dersom de oppfyller kravene i bokføringsloven.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-001/004/005/006 — LEG-004 Part II transition to §5-2-9; LEG-001 §3 nr.3; LEG-006 §5.2.
- Verification: VERIFIED at the scope stated.
- Assessment: The current sentence omits the express agreement condition. Structural suitability alone does not authorize unilateral selection of another format.
- Proposed action: Replace only this paragraph.
- Exact proposed Bokmål text: “I perioden 1. januar 2027 til 31. desember 2029 kan partene avtale å bruke andre elektroniske fakturaformater enn de godkjente standardene. Formatet må oppfylle kravene i bokføringsloven til strukturert elektronisk faktura som er egnet for automatisert behandling.”
- Recommended phase: Owner-approved A01 correction before R05.
- Owner approval: Yes; Package A.

### REG-AUD-004 — KEEP — P3

- Audit target: AUD-01. Public route: https://www.jobbleder.no/blogg/nye-krav-til-e-fakturering-2027.
- Source: `content/blogPosts.ts:165`. Exact selector/location: id=19; Finnes det unntak fra de nye kravene?.
- Exact existing Norwegian wording: “Det finnes enkelte unntak fra kravene til elektronisk fakturering. Hvilke unntak som gjelder, avhenger av virksomhetens situasjon og vilkårene i regelverket. Se Skatteetatens oppdaterte veiledning for nærmere informasjon.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-004/006 — Future §1-2; §§1-1,8-13-2,8-14-2; LEG-006 §§5.2–5.3.
- Verification: VERIFIED at the scope stated.
- Assessment: The owner-approved general explanation remains accurate. Full future §1-2 is now retrieved but this does not authorize reinserting a threshold. No 50,000 threshold or specific eligibility appears in A01 summary, body or FAQ. The direct Skatteetaten link remains.
- Proposed action: Preserve wording, link and legal disclaimer.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-005 — KEEP — P3

- Audit target: AUD-01. Public route: https://www.jobbleder.no/blogg/nye-krav-til-e-fakturering-2027.
- Source: `content/blogPosts.ts:121`. Exact selector/location: id=19; Eksempel 1 and Eksempel 4.
- Exact existing Norwegian wording: “Du kan derfor fortsatt sende en vanlig PDF-faktura, forutsatt at fakturaen oppfyller øvrige gjeldende krav.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-001/005; REF-003; TECH-003 — §10 second paragraph; REF-003 Elektronisk faktura og betaling.
- Verification: VERIFIED at the scope stated.
- Assessment: B2C exclusion is limited to the new B2B requirement and preserves other invoice rules. B2G is correctly treated as a separate existing procurement regime, with contract/reference checks.
- Proposed action: Preserve both examples; do not recast public-sector requirements as first starting in 2027.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-006 — KEEP — P3

- Audit target: AUD-02. Public route: https://www.jobbleder.no/ehf-faktura.
- Source: `content/ehfProduct.ts:14`. Exact selector/location: requirements.paragraphs; hero availability; audience cases; FAQs and FAQPage.
- Exact existing Norwegian wording: “Fra 1. januar 2027 innføres nye krav til elektronisk fakturering mellom bokføringspliktige virksomheter i Norge, med overgangsregler og unntak.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-001/004/005; TECH-001 — §10; §5-2-9; LEG-005 scope/formats.
- Verification: VERIFIED at the scope stated.
- Assessment: Landing copy is qualified, links to A01, distinguishes consumers and explicitly says unavailable. FAQ does not promise a date, price, entitlement or full bookkeeping functionality.
- Proposed action: Preserve landing intent, metadata and matching FAQPage answers.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-007 — KEEP — P3

- Audit target: AUD-03. Public route: https://www.jobbleder.no/.
- Source: `components/home/EhfAnnouncement.tsx:17`. Exact selector/location: #ehf-home-announcement; availability paragraph.
- Exact existing Norwegian wording: “EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-001/002; product baseline — §10 commencement; accepted current-product scope.
- Verification: VERIFIED at the scope stated.
- Assessment: The announcement accurately describes future work, not present sending. Its short general 2027 context is appropriate for the homepage.
- Proposed action: Preserve announcement and both destination links; no expanded legal checklist.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-008 — KEEP — P3

- Audit target: AUD-04. Public route: https://www.jobbleder.no/fakturaprogram-gratis.
- Source: `content/invoiceProduct.ts:36`. Exact selector/location: headline; comparison; faqs[0,1,6]; InvoiceShowcase sibling paragraph.
- Exact existing Norwegian wording: “Begge har ubegrenset fakturering. Free gir PDF-er med Jobbleder-vannmerke. Med Premium velger du enten egen firmalogo eller PDF uten grafisk profil og vannmerke. Dette er alternative utseendevalg.”
- Production wording: Same wording observed in production.
- Sources and exact passage: Product baseline; LEG-005 — Accepted Free/PDF baseline; LEG-005 PDF distinction.
- Verification: VERIFIED at the scope stated.
- Assessment: Unlimited creation refers to the current PDF product. Nearby unavailable statement prevents interpretation as free/unlimited EHF. Premium concerns branding. No app feature/price test was performed.
- Proposed action: Preserve Free and Premium claims in context.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-009 — KEEP — P3

- Audit target: AUD-05. Public route: https://www.jobbleder.no/faktura-krav.
- Source: `components/product/invoice/InvoiceRequirementsPage.tsx:54`. Exact selector/location: #betingede-krav; R04 EHF05-005.
- Exact existing Norwegian wording: “Krav til opplysningene i fakturaen må skilles fra krav til fakturaformatet. Fra 1. januar 2027 innføres nye krav til elektronisk fakturering mellom bokføringspliktige virksomheter, med overgangsregler og unntak. En vanlig PDF er ikke en strukturert elektronisk faktura.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-001/004/005/007 — §3 nr.3; §5-2-9; LEG-007 attachments.
- Verification: VERIFIED at the scope stated.
- Assessment: Accurately separates invoice fields and transmission format. Existing buyer name/address-or-org wording is current law; the 2028 change is enrichment, not a current error. FAQ/schema has no universal compliance guarantee.
- Proposed action: Preserve R04 and existing current requirements.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-010 — KEEP — P3

- Audit target: AUD-06. Public route: https://www.jobbleder.no/lage-faktura.
- Source: `components/product/invoice/InvoiceGuidePage.tsx:73`. Exact selector/location: step 5; R04 EHF05-006.
- Exact existing Norwegian wording: “PDF kan brukes i situasjoner der det ikke gjelder krav om strukturert elektronisk fakturering, forutsatt at øvrige fakturakrav er oppfylt. Kontroller hvilke krav som gjelder for kunden før du velger fakturaformat.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-005/006/007 — LEG-005 PDF; LEG-006 §5.2; LEG-007 system transfer.
- Verification: VERIFIED at the scope stated.
- Assessment: Conditional PDF/manual-send guidance is accurate for today’s product. FAQ/schema about generation and PDF does not imply EHF sending.
- Proposed action: Keep tutorial and link.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-011 — KEEP — P3

- Audit target: AUD-07. Public route: https://www.jobbleder.no/instruksjoner.
- Source: `content/instructionGuides.ts:20`. Exact selector/location: opprett-faktura guide; step Lagre eller generer PDF; active override in InstructionsHub.
- Exact existing Norwegian wording: “Velg Lagre for å lagre dokumentet, eller Generer når du vil lage PDF. Last ned filen og send den selv til kunden når PDF er et egnet fakturaformat. Kontroller hvilke krav som gjelder for kunden og salget.”
- Production wording: Same wording observed in production.
- Sources and exact passage: Product baseline; LEG-005/007 — PDF definition and system-to-system distinction.
- Verification: VERIFIED at the scope stated.
- Assessment: Active guide qualifies when PDF is suitable and explicitly says the user sends it. The adjacent note separates Premium PDF branding. Legacy instructionContent steps overridden by this guide are not treated as active findings.
- Proposed action: Preserve guide and protected timesheet instructions.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-012 — KEEP — P3

- Audit target: AUD-08. Public route: https://www.jobbleder.no/blogg/gratis-fakturaprogram-handverkere.
- Source: `content/blogPosts.ts:370`. Exact selector/location: id=3; R04 EHF05-007; body / CTA.
- Exact existing Norwegian wording: “I dagens Jobbleder kan du opprette et ubegrenset antall fakturaer gratis og laste dem ned som PDF med Jobbleder-vannmerke. Du sender filen selv til kunden. EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-005/007; product baseline — LEG-005 PDF distinction; LEG-007 scope/system transfer.
- Verification: VERIFIED at the scope stated.
- Assessment: Free watermark, manual sending and unavailable EHF are explicit.
- Proposed action: Preserve accepted R04 wording, links, summary, metadata and Article schema.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-013 — KEEP — P3

- Audit target: AUD-09. Public route: https://www.jobbleder.no/blogg/innhold-i-faktura.
- Source: `content/blogPosts.ts:599`. Exact selector/location: id=5; R04 EHF05-008; body / CTA.
- Exact existing Norwegian wording: “Opplysningene i fakturaen og formatet den sendes i er to forskjellige spørsmål. En vanlig PDF er ikke en strukturert elektronisk faktura. De nye kravene til elektronisk fakturering har overgangsregler og unntak.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-005/007; product baseline — LEG-005 PDF distinction; LEG-007 scope/system transfer.
- Verification: VERIFIED at the scope stated.
- Assessment: Information requirements are separated from format; no PDF-as-EHF claim.
- Proposed action: Preserve accepted R04 wording, links, summary, metadata and Article schema.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-014 — KEEP — P3

- Audit target: AUD-10. Public route: https://www.jobbleder.no/blogg/hvordan-lage-gratis-faktura.
- Source: `content/blogPosts.ts:907`. Exact selector/location: id=8; R04 EHF05-009; body / CTA.
- Exact existing Norwegian wording: “PDF kan fortsatt brukes når det ikke gjelder krav om strukturert elektronisk fakturering, forutsatt at øvrige fakturakrav er oppfylt. EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-005/007; product baseline — LEG-005 PDF distinction; LEG-007 scope/system transfer.
- Verification: VERIFIED at the scope stated.
- Assessment: PDF suitability is conditional and EHF unavailable.
- Proposed action: Preserve accepted R04 wording, links, summary, metadata and Article schema.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-015 — KEEP — P3

- Audit target: AUD-11. Public route: https://www.jobbleder.no/blogg/timeliste-og-faktura.
- Source: `content/blogPosts.ts:1436`. Exact selector/location: id=12; R04 EHF05-010; body / CTA.
- Exact existing Norwegian wording: “Et kontrollert fakturagrunnlag er nyttig uansett hvilket format fakturaen skal sendes i. Jobbleder forbereder støtte for EHF-fakturering. Funksjonaliteten er under utvikling og er foreløpig ikke tilgjengelig.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-005/007; product baseline — LEG-005 PDF distinction; LEG-007 scope/system transfer.
- Verification: VERIFIED at the scope stated.
- Assessment: The timesheet workflow is current; future EHF is unavailable. No protected timesheet correction is justified.
- Proposed action: Preserve accepted R04 wording, links, summary, metadata and Article schema.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-016 — KEEP — P3

- Audit target: AUD-12. Public route: https://www.jobbleder.no/blogg/nar-sende-faktura.
- Source: `content/blogPosts.ts:1603`. Exact selector/location: id=14; R04 EHF05-002; body / CTA.
- Exact existing Norwegian wording: “Vil du lage faktura raskere og få bedre oversikt? Prøv Jobbleder gratis.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-005/007; product baseline — LEG-005 PDF distinction; LEG-007 scope/system transfer.
- Verification: VERIFIED at the scope stated.
- Assessment: CTA invites faster creation; it no longer claims in-app delivery or guaranteed EHF payment.
- Proposed action: Preserve accepted R04 wording, links, summary, metadata and Article schema.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-017 — KEEP — P3

- Audit target: AUD-13. Public route: https://www.jobbleder.no/blogg/hva-er-ehf-faktura.
- Source: `content/ehfA02.ts:28`. Exact selector/location: definition; comparison table; A02-V01/V02; headings and body.
- Exact existing Norwegian wording: “En EHF-faktura er en elektronisk faktura med strukturerte data som kan leses og behandles automatisk av mottakerens økonomisystem. EHF står for elektronisk handelsformat og brukes blant annet til fakturering mellom bedrifter og til offentlig sektor.”
- Production wording: Not published (HTTP404); quote is accepted local text.
- Sources and exact passage: LEG-001/004; TECH-001/002/004 — §3 nr.3; §5-2-9; TECH-004 §§5,14.
- Verification: VERIFIED at the scope stated.
- Assessment: Generic EHF/Peppol explanation, credit notes, XML and optional automated processing are supported. Diagrams are general illustrations, not screenshots of live EHF. No detailed legal-form/threshold assertion.
- Proposed action: Retain accepted local A02 unchanged; R05 remains separately gated.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-018 — KEEP — P3

- Audit target: AUD-13. Public route: https://www.jobbleder.no/blogg/hva-er-ehf-faktura.
- Source: `content/ehfA02.ts:568`. Exact selector/location: FAQ XML/email, attachments, payment and product availability.
- Exact existing Norwegian wording: “Obligatoriske fakturaopplysninger må likevel fremgå av selve den elektroniske fakturaen.”
- Production wording: Not published (HTTP404); quote is accepted local text.
- Sources and exact passage: LEG-007; TECH-004/005 — LEG-007 email and PDF supplement headings; TECH-004 §7.2.10; TECH-005 §§2.1.1–2.2.
- Verification: VERIFIED at the scope stated.
- Assessment: FAQ already says XML email is not compliant system transfer, mandatory fields belong in the electronic invoice, attachments are supplemental and delivery is not approval/payment. Current PDF/unavailable EHF is explicit.
- Proposed action: Retain eight FAQs and accepted publication source gate; no FAQ schema expansion.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

### REG-AUD-019 — ENRICH — P2

- Audit target: AUD-05. Public route: https://www.jobbleder.no/faktura-krav.
- Source: `content/seoPages.ts:883`. Exact selector/location: slug=faktura-krav; required checklist buyer field; add future-dated note after current buyer guidance.
- Exact existing Norwegian wording: “Kjøper: navn og adresse eller organisasjonsnummer. En privatkunde trenger ikke et organisasjonsnummer.”
- Production wording: Rendered as the separate label “Kjøper” followed by “Navn og adresse eller organisasjonsnummer. En privatkunde trenger ikke et organisasjonsnummer.” The renderer splits the source label at the colon and capitalizes the first body letter; the current rule is unchanged.
- Sources and exact passage: LEG-004/005 — §5-1-2 first paragraph new second/third sentences; §5-2-1 fourth; Part II 2028 commencement.
- Verification: VERIFIED at the scope stated.
- Assessment: Current field is accurate. A dated note would help readers preparing for 2028 without applying future law early. Also useful as A01 timeline addition.
- Proposed action: Optional dated note; do not replace current buyer rule or change FAQ/schema unnecessarily.
- Exact proposed Bokmål text: “Fra 1. januar 2028 skal kjøpers organisasjonsnummer alltid angis ved salg til bokføringspliktig kjøper. Fra samme dato skal salgsdokumentet alltid oversendes til bokføringspliktig kjøper.”
- Recommended phase: Optional consolidation / A01 timeline; Package C.
- Owner approval: Yes.

### REG-AUD-020 — ENRICH — P2

- Audit target: AUD-01. Public route: https://www.jobbleder.no/blogg/nye-krav-til-e-fakturering-2027.
- Source: `content/blogPosts.ts:172`. Exact selector/location: id=19; after Hva endres i 2030?; distinguish separate 2027 milestone.
- Exact existing Norwegian wording: “Fra samme tidspunkt innføres det også krav om digital bokføring for virksomheter som omfattes av regelverket.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-004/005 — §7-7 third and §7-8 first; Part II 2027 commencement; LEG-005 electronic availability heading.
- Verification: VERIFIED at the scope stated.
- Assessment: The 2030 statement is accurate. Electronic availability is a separate 2027 change, useful to mention without turning this article into an accounting-system guide.
- Proposed action: Optional short separate paragraph; preserve 2030 statement.
- Exact proposed Bokmål text: “Fra 1. januar 2027 oppheves unntaket fra kravet om elektronisk tilgjengelighet for bokføringspliktige med omsetning under 5 millioner kroner. Dette må skilles fra kravet om digital bokføring som innføres fra 1. januar 2030.”
- Recommended phase: Optional A01 consolidation; Package C.
- Owner approval: Yes.

### REG-AUD-021 — ENRICH — P2

- Audit target: AUD-01. Public route: https://www.jobbleder.no/blogg/nye-krav-til-e-fakturering-2027.
- Source: `content/blogPosts.ts:88`. Exact selector/location: id=19; Hva er en elektronisk faktura? after information list; source list.
- Exact existing Norwegian wording: “Informasjonen kan blant annet omfatte:”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-007; TECH-004 — LEG-007 Kan elektronisk faktura suppleres av dokumentasjon i pdf-format?; TECH-004 §7.2.10.
- Verification: VERIFIED at the scope stated.
- Assessment: The illustrative field list is not false. A concise clarification would prevent readers moving mandatory fields into PDF attachments. A02 already contains this safeguard.
- Proposed action: Optional addition and direct link to the 1 December Q&A in A01 sources.
- Exact proposed Bokmål text: “Obligatoriske fakturaopplysninger må fremgå av selve den elektroniske fakturaen. Vedlegg, for eksempel en timeliste, kan supplere fakturaen, men kan ikke erstatte opplysninger som skal stå i fakturaen.”
- Recommended phase: Optional A01 consolidation / A05; Package C.
- Owner approval: Yes.

### REG-AUD-022 — DEFER — P2

- Audit target: AUD-01. Public route: https://www.jobbleder.no/blogg/nye-krav-til-e-fakturering-2027.
- Source: `content/blogPosts.ts:135`. Exact selector/location: id=19; ENK section and generic exceptions; future A03 only.
- Exact existing Norwegian wording: “Et enkeltpersonforetak er ikke automatisk unntatt fra de nye kravene.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-004/006; REF-001/002C — Future §1-2 full text; LEG-006 §5.2; regnskapsloven §1-2; skatteforvaltningsforskriften §8-2-1(2).
- Verification: VERIFIED at the scope stated.
- Assessment: Full exception text now retrieved; eligibility has multiple exclusions and system functionality conditions. It is not a VAT registration threshold or automatic exemption for every small ENK. Owner removal remains authoritative for A01.
- Proposed action: Reserve detailed eligible-form/turnover discussion for separately approved A03, with all conditions and application distinctions; no threshold reinsertion now.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: Future A03; Package D.
- Owner approval: Yes, separate copy approval and legal-scope review.

### REG-AUD-023 — DEFER — P3

- Audit target: AUD-13. Public route: https://www.jobbleder.no/blogg/hva-er-ehf-faktura.
- Source: `content/ehfA02.ts:177`. Exact selector/location: Hvordan ser en EHF-faktura ut? PDF-view paragraph; future A04.
- Exact existing Norwegian wording: “En slik PDF-visning er likevel ikke det samme som den strukturerte elektroniske fakturaen.”
- Production wording: Not published (HTTP404); quote is accepted local text.
- Sources and exact passage: LEG-001/002; TECH-004 — §13 second paragraph original-format retention; 2027 commencement; TECH-004 §14.
- Verification: VERIFIED at the scope stated.
- Assessment: PDF view distinction is accurate. Original-format retention belongs in deeper EHF-versus-PDF education and internal archival handover, not a required A02 rewrite.
- Proposed action: Reserve storage treatment for A04 and TRH-006.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: Future A04; Package D.
- Owner approval: Yes.

### REG-AUD-024 — DEFER — P3

- Audit target: AUD-13. Public route: https://www.jobbleder.no/blogg/hva-er-ehf-faktura.
- Source: `content/ehfA02.ts:546`. Exact selector/location: FAQ Kan jeg sende en EHF-faktura på e-post?; future A05.
- Exact existing Norwegian wording: “En XML-fil kan teknisk sett sendes som et e-postvedlegg. Dette er imidlertid ikke det samme som å sende en strukturert elektronisk faktura mellom systemer på en måte som oppfyller kravene til elektronisk fakturering.”
- Production wording: Not published (HTTP404); quote is accepted local text.
- Sources and exact passage: LEG-007; TECH-001/004 — LEG-007 email heading; TECH-004 §14.
- Verification: VERIFIED at the scope stated.
- Assessment: Accepted answer already captures the condition. A step-by-step sending guide can later explain system-to-system transfer and supporting documents without duplicating A02.
- Proposed action: Reserve operational detail and no-dispensation-by-PDF warning for A05.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: Future A05; Package D.
- Owner approval: Yes.

### REG-AUD-025 — DEFER — P3

- Audit target: AUD-13. Public route: https://www.jobbleder.no/blogg/hva-er-ehf-faktura.
- Source: `content/ehfA02.ts:133`. Exact selector/location: Hva er Peppol?; future A06.
- Exact existing Norwegian wording: “Peppol er et internasjonalt rammeverk og nettverk for elektronisk utveksling av forretningsdokumenter.”
- Production wording: Not published (HTTP404); quote is accepted local text.
- Sources and exact passage: LEG-007; TECH-001/002/003 — LEG-007 introduction; TECH-001 network components; TECH-003 authority/SMP.
- Verification: VERIFIED at the scope stated.
- Assessment: Short definition is accurate. Registry, access-point and capability checks deserve A06, not a homepage expansion or claim of Jobbleder certification.
- Proposed action: Reserve Peppol discovery and registry detail for A06.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: Future A06; Package D.
- Owner approval: Yes.

### REG-AUD-026 — DEFER — P2

- Audit target: AUD-01. Public route: https://www.jobbleder.no/blogg/nye-krav-til-e-fakturering-2027.
- Source: `content/blogPosts.ts:110`. Exact selector/location: id=19; scope sentence; no international detail currently asserted.
- Exact existing Norwegian wording: “Det avgjørende er ikke bare hvilken selskapsform du har, men også om virksomheten omfattes av bokføringsplikten, hvem du fakturerer, og hvilke overgangsregler eller unntak som gjelder.”
- Production wording: Same wording observed in production.
- Sources and exact passage: LEG-006/007 — LEG-006 §5.3; LEG-007 foreign-business and group-invoicing headings.
- Verification: VERIFIED at the scope stated.
- Assessment: Norwegian bookkeeping scope can include foreign branches/non-established VAT subjects. No group exemption; individual dispensations require documented case-specific grounds. Existing marketing does not assert otherwise.
- Proposed action: Keep detailed foreign-scope/enforcement/VAT-deduction analysis internal; refer separately to main-project review, not international marketing.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: Internal regulatory documentation; Package D.
- Owner approval: Yes for any later public expansion.

### REG-AUD-027 — DEFER — P3

- Audit target: AUD-02. Public route: https://www.jobbleder.no/ehf-faktura.
- Source: `content/ehfProduct.ts:78`. Exact selector/location: faqs: Når blir EHF tilgjengelig i Jobbleder?.
- Exact existing Norwegian wording: “Vi vil informere nærmere om tilgjengelighet når funksjonaliteten er klar.”
- Production wording: Same wording observed in production.
- Sources and exact passage: Accepted product baseline; TECH-005 — Product availability evidence boundary; TECH-005 §2.1.
- Verification: VERIFIED at the scope stated.
- Assessment: No public evidence authorizes launch dates, EHF price/Free/Premium entitlement, send/receive guarantees or certification. Absence of a launch commitment is appropriate.
- Proposed action: Keep current statement until separately verified launch milestone; no roadmap mutation.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: Post-launch communication; Package D.
- Owner approval: Yes.

### REG-AUD-028 — KEEP — P3

- Audit target: Additional routes (§11); representative /faktura-eksempel. Public route: https://www.jobbleder.no/faktura-eksempel.
- Source: `content/seoPages.ts:815`. Exact selector/location: additional-route table in §11; invoice example body current product paragraph.
- Exact existing Norwegian wording: “I Jobbleder legger du inn egne kundeopplysninger og fakturalinjer, kontrollerer beløpene og genererer PDF. Du laster ned fakturaen og sender den manuelt. Oppretting og eksport er tilgjengelig i Free, med Jobbleder-vannmerke på PDF-en.”
- Production wording: Same wording observed in production.
- Sources and exact passage: Product baseline; LEG-005/007 — PDF and system-transfer distinction; no EHF-only assertion.
- Verification: VERIFIED at the scope stated.
- Assessment: Additional active routes and shared cards describe PDF documents, checked conversion or general existing invoice fields. No new claim of live EHF, guaranteed compliance/payment or free EHF was observed. Shared summaries are not independent EHF implementations.
- Proposed action: Preserve additional routes and protected timesheets; retain relevant links to the dedicated requirements guide.
- Exact proposed Bokmål text: None; no copy change proposed in this finding.
- Recommended phase: No implementation.
- Owner approval: No change requested.

## 13. KEEP / UPDATE / REMOVE / VERIFY / ENRICH / DEFER summary

| Classification | Count | IDs |
| --- | --- | --- |
| KEEP | 17 | REG-AUD-001, REG-AUD-004, REG-AUD-005, REG-AUD-006, REG-AUD-007, REG-AUD-008, REG-AUD-009, REG-AUD-010, REG-AUD-011, REG-AUD-012, REG-AUD-013, REG-AUD-014, REG-AUD-015, REG-AUD-016, REG-AUD-017, REG-AUD-018, REG-AUD-028 |
| UPDATE | 2 | REG-AUD-002, REG-AUD-003 |
| REMOVE | 0 | None |
| VERIFY | 0 | None |
| ENRICH | 3 | REG-AUD-019, REG-AUD-020, REG-AUD-021 |
| DEFER | 6 | REG-AUD-022, REG-AUD-023, REG-AUD-024, REG-AUD-025, REG-AUD-026, REG-AUD-027 |

UPDATE identifies the smallest needed correction/qualification. ENRICH is optional even though its legal information is verified. DEFER keeps specialist or launch-dependent detail out of unrelated existing pages. Absence of 2028 or archive details on the homepage is not a defect.

## 14. P0/P1/P2/P3 severity summary

| Severity | Count | Meaning in this audit |
| --- | --- | --- |
| P0 | 0 | No material legal/product misrepresentation observed |
| P1 | 2 | A01 agreement condition and recipient-registration qualification (002/003) |
| P2 | 5 | Optional 2028/availability/mandatory-fields additions and future eligibility/foreign-scope editorial care (019–022,026) |
| P3 | 21 | 17 accurate KEEP records and four optional deferred detail/launch records |

Severity is separate from classification; P3 KEEP entries are confirmations rather than 17 defects. Total: 28.

## 15. Exact proposed Norwegian corrections

No text below is implemented. Preserve URLs, H1s, metadata, canonicals, structured-data descriptions and publication dates.

### REG-AUD-002

Location: `content/blogPosts.ts`, id=19; Kort fortalt explanatory paragraph; reconcile list item, example 2/3, customer table, recipient section and first FAQ. Add the precise registration qualification once and make dependent wording consistent; retain exceptions and alternative-format transition.

> Frem til 1. januar 2030 gjelder sendeplikten i praksis når den bokføringspliktige mottakeren er registrert for mottak i ELMA eller et annet SMP-register som er godkjent av Peppol-nettverket. Overgangsregler og unntak kan ha betydning for hvilke krav som gjelder.

### REG-AUD-003

Location: `content/blogPosts.ts`, id=19; Hva er EHF-faktura? final paragraph. Replace only this paragraph.

> I perioden 1. januar 2027 til 31. desember 2029 kan partene avtale å bruke andre elektroniske fakturaformater enn de godkjente standardene. Formatet må oppfylle kravene i bokføringsloven til strukturert elektronisk faktura som er egnet for automatisert behandling.

### REG-AUD-019

Location: `content/seoPages.ts`, slug=faktura-krav; required checklist buyer field; add future-dated note after current buyer guidance. Optional dated note; do not replace current buyer rule or change FAQ/schema unnecessarily.

> Fra 1. januar 2028 skal kjøpers organisasjonsnummer alltid angis ved salg til bokføringspliktig kjøper. Fra samme dato skal salgsdokumentet alltid oversendes til bokføringspliktig kjøper.

### REG-AUD-020

Location: `content/blogPosts.ts`, id=19; after Hva endres i 2030?; distinguish separate 2027 milestone. Optional short separate paragraph; preserve 2030 statement.

> Fra 1. januar 2027 oppheves unntaket fra kravet om elektronisk tilgjengelighet for bokføringspliktige med omsetning under 5 millioner kroner. Dette må skilles fra kravet om digital bokføring som innføres fra 1. januar 2030.

### REG-AUD-021

Location: `content/blogPosts.ts`, id=19; Hva er en elektronisk faktura? after information list; source list. Optional addition and direct link to the 1 December Q&A in A01 sources.

> Obligatoriske fakturaopplysninger må fremgå av selve den elektroniske fakturaen. Vedlegg, for eksempel en timeliste, kan supplere fakturaen, men kan ikke erstatte opplysninger som skal stå i fakturaen.

For REG-AUD-002, the minimum sufficient change is the explanatory paragraph quoted above, then a consistency check of the existing summary list, examples, table and FAQ; do not mechanically replace every “kan motta” phrase with a claim that registry status is the sole legal test. A recipient-section clarification, if needed to avoid repetition elsewhere, can read: “Kontroller om kunden er registrert for mottak i ELMA eller et annet SMP-register som er godkjent av Peppol-nettverket, og hvilke dokumenttyper kunden kan motta.” Keep the existing exceptions/transition qualifications.

For REG-AUD-021’s optional source addition, exact label: “Skatteetaten – Krav til å utstede elektronisk faktura fra 1. januar 2027 – spørsmål og svar”; href: https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/krav-til-a-utstede-elektronisk-faktura-fra-1.-januar-2027--sporsmal-og-svar/. Existing source references remain. The small-business threshold is not proposed for restoration in A01 or A02.

## 16. Existing A02 acceptance reconciliation

**ACCEPTED status preserved; no A02 correction required by this audit.** Inspected all 106 local content blocks, definition, five-row PDF/EHF comparison, both A02-V01/V02 general diagrams, eight FAQ questions/answers, source references, links and existing rendered HTML. Its technical/general claims align with LEG-001/004/007 and TECH-001–005. In particular XML email alone is insufficient, mandatory fields stay in the electronic invoice, attachments supplement, technical confirmation is not approval/payment, and current Jobbleder only creates/downloads PDF. No numeric §1-2 or blanket ENK exemption claim appears.

The accepted report’s “PUBLICATION GATE — VERIFIED” is reconciled as a narrow factual/source gate, not release authorization. Its historical inability to verify complete §1-2 is retained in the original report; the present audit adds new retrieval evidence without rewriting that history. The new source result does not turn A02 into a detailed eligibility guide.

Production returns404, production sitemap has no A02, and production `/blogg` and `/blogg/kategori/faktura` contain no A02 card/link. Existing local build and collections contain A02, as expected for accepted unreleased work. All six runtime files, one report and eight evidence images remain byte-identical. RELEASE R05 remains HOLD pending owner authorization and actual publication-date reconciliation; no independent A02 publication.

## 17. Recommended changes before R05

Recommend owner approval of REG-AUD-003 (Package A) before R05 because it supplies an express legal condition omitted from A01. Recommend also accepting REG-AUD-002 (Package B) for the recipient-registration qualification and consistency review. These are small A01 consolidations, not a new article rewrite. The regulatory evidence is sufficient to formulate these changes; no source-access hold remains on the present general copy.

A02 requires no new factual correction from this audit. Maintain its accepted source gate, R05 release hold and publication-date reconciliation. Optional Package C can be considered separately; it is not an automatic release blocker. Do not extend this task to implement any recommendation.

## 18. Recommended future editorial additions

| Destination | Findings / topic | Scope decision |
| --- | --- | --- |
| A01 legal article | 002,003; optionally019–021 | Own the legal decision overview, precise transition and dated milestones |
| EHF landing + homepage | 006,007,027 | Keep short pre-launch positioning; route legal detail to A01 |
| R04 pages | 008–016; optional019 on /faktura-krav | Keep present PDF tutorials/product intent; do not duplicate the legal guide |
| A02 educational article | 017,018,023–025 | Preserve accepted definition, diagrams and FAQ; avoid detailed eligibility expansion |
| Future A03 — ENK and AS | 022 | Explain cumulative conditions; recheck cross-references, goods/services scope and computation before detailed advice |
| Future A04 — EHF versus PDF | 023; RB-04/07 | Original-format retention versus PDF view; field/attachment distinction |
| Future A05 — Sending EHF | 024;021 | Recipient checks, compliant system transfer, data validation, optional attachments and no automatic approval/payment |
| Future A06 — Peppol | 025 | Separate format, network, access points and registry/capability discovery |
| Post-launch communication | 027 | Only after actual availability, tested scope and separately approved pricing/entitlement/launch claims |
| Internal documentation only | 026; TRH001–006 | Foreign scope, group invoicing, individual dispensation/enforcement and implementation-relevant obligations |

Keep search intent distinct. Do not change protected timesheet acquisition content, metadata, headings, URLs or article dates. No unsupported certification, legal compliance, pricing or faster-payment guarantee is recommended.

## 19. Proposed owner decision packages

| Package | Finding IDs | Exact routes / files | Owner decision |
| --- | --- | --- | --- |
| A — Mandatory corrections | REG-AUD-003 | /blogg/nye-krav-til-e-fakturering-2027 — content/blogPosts.ts id=19, alternative-format paragraph | Approve smallest agreement-condition replacement before R05 |
| B — Important qualifications | REG-AUD-002 | /blogg/nye-krav-til-e-fakturering-2027 — content/blogPosts.ts id=19, recipient paragraph and consistency review | Approve ELMA/approved-SMP qualification |
| C — Editorial enrichment | REG-AUD-019,020,021 | /faktura-krav — content/seoPages.ts; /blogg/nye-krav-til-e-fakturering-2027 — content/blogPosts.ts | Optional dated2028 note, distinct2027 availability note, mandatory-field/attachment clarification and Q&A link |
| D — Deferred or unresolved matters | REG-AUD-022–027; TRH-EHF-001–006 | Existing anchors: A01 content/blogPosts.ts, A02 content/ehfA02.ts, /ehf-faktura content/ehfProduct.ts. Future A03–A06 URLs/files not yet authorized or assigned. Internal handover only in this report. | Separate future copy, launch and main-roadmap review; no current runtime change |

Package D includes bounded future operational/legal questions, not a source-access blocker for current A01/A02. No package is implemented. KEEP records001,004–018,028 need no owner approval to remain unchanged.

## 20. Technical Roadmap Handover

Informational only: six existing IDs preserved; no new candidate is needed. Suggested destinations are conceptual areas for separate main-project review, not a backend prompt, data model, migration or automatic roadmap update.

| ID / title | Source findings / sources | Reason and suggested main-roadmap destination | Open questions | Verification |
| --- | --- | --- | --- | --- |
| TRH-EHF-001 — Regulatory Decision Model | 002,003,004,022,026; LEG001–007; REF001/002C | Keep party/transaction scope, automatic exception, agreed-format transition and granted dispensation distinct; regulatory requirements review | How will actual eligibility be validated? Clarify §1-2 goods/services wording and turnover computation before relying on an automated exception. | Legal baseline verified; individual eligibility and product decisions require separate review |
| TRH-EHF-002 — Customer Data and Recipient Capability Model | 002,019,025; LEG004/005/007; TECH001–003 | Recipient organisation number, registry and supported document capability; customer/recipient requirements review | Which source establishes current receiving capability, how often is it rechecked, and which references/document profiles are required? | General requirements verified; no App schema inspected |
| TRH-EHF-003 — Unified Financial Snapshot for PDF and EHF | 017,018,021,023; LEG001/007; TECH004 | Same checked sale information across visual view and structured document; invoice document-integrity review | How will required fields and supplementary work documentation be validated and kept consistent across representations? | Mandatory-field and format distinction verified; no implementation designed |
| TRH-EHF-004 — Invoice, Delivery and Payment Lifecycle Separation | 018,024,027; TECH005 §§2.1–2.2; LEG007 | Avoid treating transport acknowledgement as business acceptance or settlement; invoicing-status requirements review | Which transport/business/payment evidence is actually available? What can public product wording truthfully state? | Technical distinctions verified; provider behavior remains future product verification |
| TRH-EHF-005 — Regulatory Milestones 2027, 2028 and 2030 | 001,019,020,022; LEG001–005 | Separate issue/receipt, buyer data, forwarding, electronic availability and digital bookkeeping; compliance calendar review | Who owns monitoring amendments and the exact feature/publication gates? Which exceptions apply to actual customers? | Commencement texts verified; no launch date or roadmap action authorized |
| TRH-EHF-006 — Electronic Availability and Archival Requirements | 020,023; LEG001 §13, LEG002, LEG004 §§7-7/7-8, LEG005 | Original-format electronic invoice retention and electronic accounting-data availability differ; archival/export requirements review | What existing obligations apply to the actual service boundary? How are original format, retention/export and cessation handled by the responsible parties? | General legal baseline verified; no storage architecture or certification claim |

Do not infer that Jobbleder Page or its PDF feature becomes a full bookkeeping system. All candidates require separate owner/main-project review.

## 21. Protected-content integrity

The original phase-entry inventory was recovered from `.reg-audit-tmp/entry.json`, retained by the interrupted execution. It contains 517 path/SHA-256 pairs plus the original Git status, branch, HEAD and empty staged diff. It was not reconstructed from the current tree. Every path was re-read and compared during recovery: **517/517 MATCH, 0 missing, 0 changed**. The complete original inventory below makes the historical comparison inspectable after temporary-file removal.

The accepted A02 15-file manifest is:

| Accepted file | Entry SHA-256 / final comparison |
| --- | --- |
| content/blogPosts.ts | 1c866459a60f219575d665661b785b6ca3b18571d4a98dbb06a538d2d9ee5bc9 — MATCH |
| app/blogg/[slug]/page.tsx | 9fdbb6f1cbb14db1de03511a7079daa5a374c72c2b63c77b6ca1f49e3e870e16 — MATCH |
| components/blog/blogProductExample.module.css | 13ebfd81d30e6c4be71e91ee11c71b7d888718109154d273e29fb069c3da8f8f — MATCH |
| content/ehfA02.ts | 569ec575fb34c2e753e52eebf2465386d1b396824d50163dfd5873bf2168bb69 — MATCH |
| components/blog/ProcessDiagram.tsx | 46f5ba7afbdbe64621801ff54b567eec6c83ffe9c739244b17bd79c46afb4194 — MATCH |
| components/blog/processDiagram.module.css | b905040ac52310d37674b864704b0ecc8c016316f01c831d2351cd1496056c59 — MATCH |
| docs/growth-ehf-06b3-a02-ehf-educational-article.md | bd1ca0821e7b64a8e7a9450c9771233beed03c224a0dad65387833cd34910219 — MATCH |
| docs/growth-ehf-06b3-a02-evidence/A02-V01-1440.png | 3cff6c3eb5c1517997bb5b5d49b0d6b00a5e5f471604448a3991914fb0623a78 — MATCH |
| docs/growth-ehf-06b3-a02-evidence/A02-V01-375.png | 173793d717178c13f1e8daf35c8384a751df3e75d8589bd01c795e8a19919cd6 — MATCH |
| docs/growth-ehf-06b3-a02-evidence/A02-V02-1440.png | a5efffeaf66f6c7e913750afd9f96877017dd8abc4819c34ac80f29c6f9ea5b6 — MATCH |
| docs/growth-ehf-06b3-a02-evidence/A02-V02-375.png | 27ace7fc0478c267795cf2a4618d21abb6afd3a82dcdc856ce6280f582d3909e — MATCH |
| docs/growth-ehf-06b3-a02-evidence/article-1440.png | 507fca79c54b84c29f60ce96f6d30ee9a1bbeaa2a2293ef7cb5127f004c151d3 — MATCH |
| docs/growth-ehf-06b3-a02-evidence/article-375.png | 1fb8c029976ae4d0e7548e1a69563d7af10ab8a78c80f48bdfd0fc313a1485a1 — MATCH |
| docs/growth-ehf-06b3-a02-evidence/comparison-table-320.png | 565f9597d51f3fb837ddcc3d084f3c304a13025a57d03600856c0f733a0c1a98 — MATCH |
| docs/growth-ehf-06b3-a02-evidence/opengraph.png | 9744a1693636c30548ac9d39ad763073dd8c19b99288c3e5f700adbb49a295a5 — MATCH |

The 115 original untracked files comprise 12 new accepted A02 files and 103 unrelated files. Their exact original paths appear in §22; all their hashes are included below and match. All tracked files, prior articles, SEO records, homepage, R04 text, protected timesheets, PDFs, application links, metadata/sitemap source, dependencies and configuration are byte-identical. No runtime source modification was made by this audit.

### Original phase-entry SHA-256 inventory (517 files)

| Phase-entry path | Original SHA-256; final comparison MATCH |
| --- | --- |
| .gitignore | 207e265ff4901f9ad9f96d8ce08530e04f9fc600815472a66d0a446096d654cd |
| app/(seo)/[slug]/opengraph-image.tsx | 3fd6a7c5ef0fbd73af1801cdecc6d55df5a9e4227d10d6c60c1e7539093ace1b |
| app/(seo)/[slug]/page.tsx | 2fd5e1d50d8d5179dfc96e668bfe450c2ba5766f2ad93ff2e0a7f9a5acaba7fc |
| app/api/contact/route.ts | 5696e87974454237e2accbe0c31edbeabbfa0f502d2f3b55caa93dc5ea22e067 |
| app/api/footprint/route.ts | 69a29bccc8cd1af5051c0a554c2acf824695e088f1cb1de09eb4b4e64a90a108 |
| app/api/handshake/route.ts | 5925db4ec4731477ca3243b2ca6caf53b6debaea7ebc9408626d296fee233ec4 |
| app/blogg/[slug]/opengraph-image.tsx | 75ffc4c2278e10e864a0ad00b3eb69344ddc1768c813322a4f615444e0ebca8d |
| app/blogg/[slug]/page.tsx | 9fdbb6f1cbb14db1de03511a7079daa5a374c72c2b63c77b6ca1f49e3e870e16 |
| app/blogg/kategori/[category]/page.tsx | 1b35d880141906bdbd33c5944327046ad66d0fc18ea438db38c3cf402867890e |
| app/blogg/page.tsx | e76f0434ba8472541fa1356fc8c7f7c7490adedc0499c87a069958e69564b75d |
| app/favicon.ico | e0141893d4086fe366c05d462fc6529dac74209ea44af12e3709f2438df1e5d8 |
| app/globals.css | 4e6be240e5eea71056fb3e0e6eda504ef8af052de0720d057ffb8fe6a7ccf756 |
| app/instruksjoner/page.tsx | e658e53654b4d7cdd1493e3df48dfb4cbdfc25c65a51f02e0f870d81035d485e |
| app/kontakt/page.tsx | c2d9b9a0d4f73be7172b61a752d58982e45a3f375a6a12453602342e2b0813fb |
| app/layout.tsx | a02f85e07c74d7d68047b55948e1ef61c0e3b53516103149d64c4151dfe921f9 |
| app/om-oss/page.tsx | 0560fc986e2962de654ea21f702cc10f7a0f9fe058bfcd68102a0a0163abea3d |
| app/opengraph-image.tsx | 28690623f295bddfed3e2672a75f8b89612e94c0a9d8c3702acda5cfc4331c58 |
| app/page.tsx | bc92444dd4e3e13f3558831a736004b5e7bf468a9cce1bce0b10697fa8b24c59 |
| app/robots.ts | a070a5525ff03eec51e6d7c42f7d78651e8b0fdfd0936a53c4531f5d76014f83 |
| app/sitemap.ts | 5366f90e0e28a9903db1423cb443599490c741bf93a246531b4218b34694ad1e |
| app/twitter-image.tsx | ff97f8aa6a8c7e1486c99630a08db2f5d66a9891292992560ec976805d368604 |
| components/blog/blogProductExample.module.css | 13ebfd81d30e6c4be71e91ee11c71b7d888718109154d273e29fb069c3da8f8f |
| components/blog/BlogProductExample.tsx | fd242e8dd74c81a23f47a1b589caf5406a5a4ace2e1cadca694ea0fe513904ae |
| components/blog/processDiagram.module.css | b905040ac52310d37674b864704b0ecc8c016316f01c831d2351cd1496056c59 |
| components/blog/ProcessDiagram.tsx | 46f5ba7afbdbe64621801ff54b567eec6c83ffe9c739244b17bd79c46afb4194 |
| components/blog/timelistComparison.module.css | a02f005a4e1985080dda6eb1ab0c8f7432eb6862927ca8c126285eb0fe1e1bc3 |
| components/blog/TimelistComparison.tsx | 3df4092c370276e92a3014a805e95f2615ec905a76147d149af3e2f3ac9c1ae8 |
| components/blog/timelistContents.module.css | efa9aee7c5b37374bac61a9565ca362b233f936b0ae5683421189309cadf4302 |
| components/blog/TimelistContents.tsx | 4feedd86efa4e0c372c1b14b22fc89ea6e52202e5a7791d9d4a6d82fb308bf8c |
| components/BlogCard.tsx | b78a182cb846f79e8e7f2a9860ba195100466cc38e9cb69415a9f8a08784e697 |
| components/BlogCategoryNav.tsx | b2e5bb85bd87b1fd96b42693b8eb35f65c2fa54db2dd6ed6fd7c35976dd12dee |
| components/BlogPreview.tsx | c796d932042872b13555370273b97ea495cfd85acd2ad5ac52d78ca413180a5b |
| components/Breadcrumbs.tsx | 798f3a9a82794b21ae46ea326ab7e44486173cc16515546e176dd5086d476c08 |
| components/ClusterNavigation.tsx | ae59527cc66c169612532c383f03c4e65c39e0e9e2a63ab0199c01f832d5d89c |
| components/ContactForm.tsx | a5e49a9d71870f0713f45e54a70fe2797c4d1c7f0d0592aa2cc848eeb9f9c052 |
| components/Container.tsx | fb065802d058693b576442fa10296fd2e33ba63b4eb9f6a59a48553aa01f6c9c |
| components/CTASection.tsx | 2a9fdd6e4ff659cfd220eeff80e88fdfc846978a53f473b81416d0b479322e67 |
| components/DownloadResources.tsx | 17bde65924f1bcfd540a3bae782e99cf0265df6db85d6797f6fbe1268d12d07b |
| components/editorial/invoiceFigure.module.css | 04c4e4ddf3fc0e757a482c38f96f80de1d68092e8bbaecbd1d421835a5f52154 |
| components/editorial/InvoiceFigure.tsx | 33c0325347c94454abf867cfd0c4a0dcccaaaaa9eea275961ef518510018006d |
| components/editorial/offerFigure.module.css | ecb71873fbf08f2f2456bdc8c5625e423590065b216861fbdfb751da64e6a416 |
| components/editorial/OfferFigure.tsx | d5c4887d1bb22c2060e54eb7f676d08e4a64aa22302191f1e44faef65285bb42 |
| components/FAQAccordion.tsx | 21cd266be7d8fa1f062521019196c6331e5bc2609b35923a3b62ae150ccb7efe |
| components/Features.tsx | 4218eb99d70e21c17f4f3baa46040e1e11a7b986a0293bdec3c06843c14e4f27 |
| components/Footer.tsx | 604a609e749a7fe7bd59b71b3d4758757f8cdf3aec382eb0326049b2e59e70f7 |
| components/GuideClusters.tsx | a41108d62f5d6dd9af8aacfe58e56edf64ed53494269ba300e6a9b301f30fc8a |
| components/Hero.tsx | ac40734ce0c96f7740bd4d094fac8e1cde2dcd5dbf1983350fc51044f45d1c83 |
| components/home/ehfAnnouncement.module.css | 50f53b6e6f9f5f00b01802e273ed098620b0b645b30c6284130e23c42442c24f |
| components/home/EhfAnnouncement.tsx | 0738bb9a68a3fb064c0038fc43db8f26d9a663e2ff37df302f2f54816c722e98 |
| components/home/home.module.css | b4582fa0d720eed73944efd7f617b6e029e4e9cccca21fa9859f64ca45b71271 |
| components/home/Homepage.tsx | 6477776e4678e7664da6aff4a5fc4a8ba8978326960db73ad4cd72d80f62e199 |
| components/HowItWorks.tsx | 93ddf61f085a593dd48686696a507e21c4c011b07ad9f7a09f720a3e56535ca8 |
| components/instructions/InstructionAnchors.tsx | c7f6ee7bccbdad0fca0a816a6b4964f98ba4e48d86cca2ba7f46fd226ba580af |
| components/instructions/instructions.module.css | 8f1b5560f8b3e055d58e603b15b3a730041c1ab8710c6e2355752b5f6d36c916 |
| components/instructions/InstructionsHub.tsx | a7ee33219c4c3012e359caca0056290d0e0d16b1c10bd89ca3a22fbf47471d2b |
| components/Navbar.tsx | d239d8308dd35dc27177b22d0aeeed2569c0ef4976e34d8721e3e474b34e5258 |
| components/product/contract/ContractEditorialMedia.tsx | ac1a5b5dca31d76d368b8ab293a3eba1e39b723fc3fb417dea8d7eb31a2945c6 |
| components/product/contract/contractGuide.module.css | d3fc4eb75d29bec6131e0f15cfe30d3b326f936ea550e1dba220af814d0f0b78 |
| components/product/contract/ContractGuidePage.tsx | 766d9c7986feecb893406d9bd6637636325f1508df0b3146130ade51752ed79c |
| components/product/contract/contractMedia.module.css | eb535fc56bf2617a04b4aab8540a67cc9d436d400ac7278b80f7b12cd9b45806 |
| components/product/contract/ContractMedia.tsx | b96eccdbef32aa4feebc125b786ded3e3785e1fb9ddab262169f9eec1be8fd05 |
| components/product/contract/contractProduct.module.css | 232870cd3f3cffa595adc35ee02b516f8a8abf48e2d055b377a9ce0893e50b0d |
| components/product/contract/ContractProductPage.tsx | 1595045dda6e609386cc92c7f854fce7cccd924de3b105f6557e962fa060257f |
| components/product/ehf/ehfProduct.module.css | 8c7d5fc2a19526dd5eeed0e318c5742d857e96f0a522543345a4407a109db2de |
| components/product/ehf/EhfProductPage.tsx | 1b6cbf0eef73690a6fbb6e60c4c16c4fd5772a420ebf8f7b9e195706d3468b06 |
| components/product/invoice/ConnectedWorkflows.tsx | bcae18ea6c0ea2c47327ab5f90ca0b98b3d3cb1e3ac8cab7b1b506c1e7053ba9 |
| components/product/invoice/invoiceExample.module.css | c0b42c50a0d240493f0aa2c6911e1b95b89ccea43feb28ac3df3229be0c46845 |
| components/product/invoice/InvoiceExamplePage.tsx | 63952301a197a1c924e2742f5790ec59bec1d442dca6b753e81c55b86e8cd48d |
| components/product/invoice/invoiceGuide.module.css | 95de9f7c3201722209666070af6743da801a938394a4fdb91710b778f96838f8 |
| components/product/invoice/InvoiceGuidePage.tsx | 640c2a25f023693a1ad4fdae7ee7ae03463a3bbcbe42e985633069db9b352aab |
| components/product/invoice/InvoiceProcess.tsx | e805815437844e3db1582346f7e159c203cda6a06b22d0096a6f6e52ab53083d |
| components/product/invoice/invoiceProduct.module.css | 7cba6d398d07cc846269de1b5affc62a4d4d5e359ce9dba8be89ad1e79833a55 |
| components/product/invoice/InvoiceProductPage.tsx | a1d6c2b8a307d5094f35727c808272fd77eaa8acc7b17c499a93341f0670d2c0 |
| components/product/invoice/invoiceRequirements.module.css | c106623bbdbbe18e3428a2151698a5a1d9cba8d6fe55303de750b6babe292f09 |
| components/product/invoice/InvoiceRequirementsPage.tsx | 92a085353295227dd60ca7cfd13cf05496a91114cb12675c111e44bd89cc4029 |
| components/product/invoice/InvoiceShowcase.tsx | bc53d4a523af37bd07ea96fe39d40e165a20a0385449daf1c2767fa153fc43a2 |
| components/product/invoice/PlanComparison.tsx | fe23b3aebe6b5a3c465443f80098d9e310fb73f03a07ed2f99fba1a440396b13 |
| components/product/invoice/ProductFAQ.tsx | 5e4a561d234be1b64332cef2515f9aefe230f4d3a28dbb667d5ce6b7776e9b49 |
| components/product/invoice/ProductFinalCTA.tsx | b37b18aa6091e79b126176ed0e5b33f584c7c900e5823d1666bfca60916818d9 |
| components/product/invoice/ProductHero.tsx | c3ceba96baf4aefcf6c6a6190bb9ccbbdba255ec09cfd1cfa24acb6d7e162665 |
| components/product/invoice/ProductValueStrip.tsx | 84ecc2e60468bc7c59404286661e8bfef883edb17710659cbd4fbee7766ee094 |
| components/product/offer/offerExample.module.css | 1fb9771e70e0b293c5bb94f65d400570e7904c1a058b098bedb0b650c5a2ce0a |
| components/product/offer/OfferExamplePage.tsx | 3a127d0e2e3cf9a435f88c369c1faf62b2065799845d21c6b3388b2be86b2313 |
| components/product/offer/offerGuide.module.css | f0d5746beeb1d8757bda8569a044a399c30d98bb4f20a680b4b966b39a730160 |
| components/product/offer/OfferGuidePage.tsx | 38df38f6e72ea8a3a0906ca65f53699a8bec68e4c669b061eaccd9355d24c033 |
| components/product/offer/offerProduct.module.css | 5d2671917ada07c73941caa7527d1bdbbecd91c4f1f3c1a661268d1f739d58c8 |
| components/product/offer/OfferProductPage.tsx | d1b26665fa1c88c93bbc044cc83e8c65ced4542bdab889f1c4482fa98709bd4b |
| components/product/ProductMediaFrame.tsx | 036e8fdd93045fe2c3d4cd41f2b58fc45bd940e05d56b2fe0fcccb5b09384d77 |
| components/product/timelist/specializedTimelist.module.css | bb9e2380d914caf472f65158a5f26434f2bc34de3d371e436347ba0c1b197390 |
| components/product/timelist/SpecializedTimelistPage.tsx | b5ccd47cf0ac0c7a7f511073435d263308d107a042388ec90681f526953f6450 |
| components/product/timelist/timelistProduct.module.css | f3a0d2be278a88e025832a79609f7f5e673ddf230e6bac6111e0273875436145 |
| components/product/timelist/TimelistProductPage.tsx | 54098e42d1a984e0d299345725bc513f4e7d0455279ccafa9fe3a94a2042c0ef |
| components/RelatedBlogPosts.tsx | efa0c6be1cfde4d9ef488276af9680ba5c1071421d5f1bd312772477e88c1343 |
| components/RelatedGuides.tsx | fb1a7866bcecc1ec77224e1ab9a8f08ed2c9837b0ae622839ceb6b17e84851f0 |
| components/RelatedSeoPages.tsx | 084cc0d21c17c9cc83264d424f794377e433c409f878e1be09da3a68f3652c88 |
| components/site/Primitives.tsx | d48deea373e7eef2b20a364f88804c004037884496c1ece81e7e2509cc29cbf7 |
| components/site/site.module.css | fecaf1db0c40fb8fa5cd9d497f431386675e6660c23f5912d43df555a6f402fd |
| components/site/SiteChrome.tsx | af77680d3d790e1255c401973c938a3642f867fac2bc5446ff9ca59ef174a0f6 |
| components/SkipLink.tsx | 8d1d1174901768fb25f468f95aafaf758f6ef8af10d45b1382a778e9fd37744b |
| components/Tracker.tsx | 4485e7770da9c435b7768e74b5ba3a3cab7f087ea0e294d62eb788b79877a46c |
| content/blogPosts.ts | 1c866459a60f219575d665661b785b6ca3b18571d4a98dbb06a538d2d9ee5bc9 |
| content/contractProduct.ts | 6c0218ff61fa233cab32f14ce312f370c11c3e1a7754a60811823e72ffaa703e |
| content/contractProductMedia.json | 9cf2d941d1c6ee752feefa07a4272dee18cca6b138db61083d96540e08943162 |
| content/contractProductVisuals.ts | fcec1f1e08cf64e830aa31aafbd13a5e4af29ab61466676a8ede3dc4ea2668bc |
| content/ehfA02.ts | 569ec575fb34c2e753e52eebf2465386d1b396824d50163dfd5873bf2168bb69 |
| content/ehfProduct.ts | d6d5bd045874c03b260dee47d334cb72bce53756528a6b1f7506670c1db1602d |
| content/homeProductMedia.json | c97a73a807f0a6202f347fc8564c96a0754422d0d5de3fd49ed215b02b62f376 |
| content/instructionContent.ts | 371e767a92b3b7bd2430bfbbfd162b774c041e54531aee03b66244a9ae871899 |
| content/instructionGuides.ts | 6b537fec2468307ece417be39a5e5dda2419234ea2c5d545224c62ee6ffa5d7c |
| content/instructionMedia.json | 1b4b28da857047d9e1cc97ee6636f474b8e31911285a9df5bf7ded59b6e48f63 |
| content/instructionMobileMedia.json | c21fc9dd04ef3cdacc2575128b86fd9b11e6a44ad6b54bf217a634e9b1b0c962 |
| content/invoiceProduct.ts | b375cab6019984b35615285056fb9b0bc7a9f07ae87015057c8ae5983b9b10df |
| content/invoiceProductMedia.json | 29ccd19850cb41e49be4f937dbaf2146621298d4da4b62db1a718842f7cb97fb |
| content/offerProduct.ts | 5785ca1d9fc204a6b204fa76177d8f6286e2296b22a0adfae564478122efa8f9 |
| content/offerProductMedia.json | b0192ca96ab81cff7b7626087f025c68f4fbf07f4a49bba2747bfe80c57e702f |
| content/seoPages.ts | 5d11a07d2707d08fb5f9ef917073063ca0840eec589086d0dc810c4512737786 |
| content/specializedTimelists.ts | 5d3290699f7f03fbfc1f128055b59913e2463364efd68e37a34f22f930c6f9b6 |
| content/timelistProduct.ts | bfaecc2a5cc13e514a21ce79f277126a28ce53a9135a72f9c10c04cd082a868a |
| content/timelistProductMedia.json | 8df6c2aa67ce1e40c14d750d6d9aaaa7a5cd5212b094c3a9d50448d619cfecd5 |
| docs/growth-ehf-02-main-editorial-article.md | 041134e080a6c09f9eef57e45397759ad3d831385c3e639d774767bd34bc5ab8 |
| docs/growth-ehf-03-ehf-landing-page.md | 40472c390a913e4486b83e04afade403b73325df7c632f34fca34267fc7d865f |
| docs/growth-ehf-04-evidence/after-announcement-1440.png | 0f63841d49ae8cacc869ee1e1d13ffe6a7b15ff488623b8b1fab728650f9ca31 |
| docs/growth-ehf-04-evidence/after-announcement-375.png | 8364c1068ab30b87f38a47170d867a806797aba75cb2c5035accaa887c6a4d55 |
| docs/growth-ehf-04-evidence/after-home-1440.png | 03f5a93eabb58a5a4d81107c14ffe724d2755679488641181774b9cda40bd3a4 |
| docs/growth-ehf-04-evidence/after-home-375.png | 508d9ff903a9de4b95b84b79654964d9ed1d0aa393e674a010419a30395c04bf |
| docs/growth-ehf-04-evidence/before-home-1440.png | 6a968b5ae7043f8182f3a57db503da6b51dd340036f6c586a03a052682cbea02 |
| docs/growth-ehf-04-evidence/before-home-375.png | 68c31a10426e8edb50243200ca3f8cb71a97b087f25af723bef085a495e84640 |
| docs/growth-ehf-04-homepage-announcement.md | a88de67abe6a11818e2b22058ff0981d65d87b83795ab3b66192d67d59b0fe11 |
| docs/growth-ehf-05a-existing-content-audit.md | 484a2658723e45fd2de42682de5e32ef403c9805c7f00c1539bcefb26d1869c6 |
| docs/growth-ehf-05b-existing-content-implementation.md | 8ef9acb4aff745d6770b6163147549a75c5dcfe474833e52de9691e7de3c3524 |
| docs/growth-ehf-06b3-a02-ehf-educational-article.md | bd1ca0821e7b64a8e7a9450c9771233beed03c224a0dad65387833cd34910219 |
| docs/growth-ehf-06b3-a02-evidence/A02-V01-1440.png | 3cff6c3eb5c1517997bb5b5d49b0d6b00a5e5f471604448a3991914fb0623a78 |
| docs/growth-ehf-06b3-a02-evidence/A02-V01-375.png | 173793d717178c13f1e8daf35c8384a751df3e75d8589bd01c795e8a19919cd6 |
| docs/growth-ehf-06b3-a02-evidence/A02-V02-1440.png | a5efffeaf66f6c7e913750afd9f96877017dd8abc4819c34ac80f29c6f9ea5b6 |
| docs/growth-ehf-06b3-a02-evidence/A02-V02-375.png | 27ace7fc0478c267795cf2a4618d21abb6afd3a82dcdc856ce6280f582d3909e |
| docs/growth-ehf-06b3-a02-evidence/article-1440.png | 507fca79c54b84c29f60ce96f6d30ee9a1bbeaa2a2293ef7cb5127f004c151d3 |
| docs/growth-ehf-06b3-a02-evidence/article-375.png | 1fb8c029976ae4d0e7548e1a69563d7af10ab8a78c80f48bdfd0fc313a1485a1 |
| docs/growth-ehf-06b3-a02-evidence/comparison-table-320.png | 565f9597d51f3fb837ddcc3d084f3c304a13025a57d03600856c0f733a0c1a98 |
| docs/growth-ehf-06b3-a02-evidence/opengraph.png | 9744a1693636c30548ac9d39ad763073dd8c19b99288c3e5f700adbb49a295a5 |
| docs/invoice-product-media.md | 3df6a104509b95c6cdaa242a6c16fc78ca1f91ee99aa97ba9cd65046fe7e4101 |
| docs/phase-3.2b-visual-integration.md | 8a25f67469e4382a538034a2297174a6568c8eaea0056049775b12a10401809c |
| docs/phase-3.2c-visual-integration.md | 41a3cf461600a0f7d054ad14852211891e0d8a1da57d5703a712d24f6289560f |
| docs/phase-3.3-homepage-final-audit.md | 95d11a644ab888aa79e4a51f8235277807a45b4351311d09d4583f6500f468cf |
| docs/phase-3.3a-release-verification.md | c1f01a087c015420d91652b405c3b9e05eeca736ba489fd93fc650cefc2adcb5 |
| docs/phase-4a.2-timeliste-implementation.md | c5043c872b64adf22c310aa7cafe9281451667637b15f3771cb4955525331a79 |
| docs/phase-4a.3-timeliste-release-audit.md | 71ca88436df1e7a0fbf61d4d1e6950acb1b6e2d74b95b21ba1e1d706e53e0b8b |
| docs/phase-4b.1-tilbud-audit.md | 240ffc49b5ffad5683bb72626fa3c6d2007ca9d974ab97f87226bbf00b85c472 |
| docs/phase-4b.2-tilbud-implementation.md | d6461981a79eee9488d6c119865c36101feb66633950f4bfa31d3b05e3563681 |
| docs/phase-4b.3-tilbud-release-audit.md | 0aeaa3f63cbc08b984ff1ad95b9112d7ca489a730020efbfe892f9291fe80647 |
| docs/phase-4b.4-tilbud-production-release.md | 457eeb6071f4f22e7dd5628f6f0e1e8d7cc96ff18daa2ec85381b70ffc79a054 |
| docs/phase-4c.1-kontrakt-audit.md | bc1d7c764a9183e0cc2ab620a7bdeedbab2923144f9b3b20117b35c6be392f79 |
| docs/phase-4c.2-kontrakt-implementation.md | fbbf25fd0521f1eb3d35fb5959dba41bc41a42d4934c6838607a305bcbf5b663 |
| docs/phase-4c.3-kontrakt-release-audit.md | 5c2b2b5769cc3c8977ae961e877a6c03a441aa546a4048fff0904119251f60ff |
| docs/phase-4c.3a-navigation-consistency-fix.md | 6328886c3a4362ce1c51f8476cb5405b2c1c31f64629692f2ecf302a6d26d6b1 |
| docs/phase-4c.4-kontrakt-navigation-production-release.md | f46c39b14e97e9a56dae1ee4af191f84b42b93d6aca1d53f65d53b3690356707 |
| docs/phase-5.1-instructions-media-audit.md | 4b6d84d8aa6daf11e1c46ff152dabbbe2415010d4f13428fca25685bfaa9ff49 |
| docs/phase-5.2a-instructions-implementation.md | 11d0d48fa26de7fe51356e2f6ec7632f06ffda6cc808bae9cbd5d303399a149f |
| docs/phase-5.2b.1-mobile-documentation-capture-plan.md | 3e791e92fefaf04345505134fee16ef70a19352bc0933950b0ade5129196da3e |
| docs/phase-5.2b.2-mobile-integration-report.md | 2abc253c0139b578bd8aaaf6cc1d4dc49f6c11acdeb2a4804c837d3e13b694ba |
| docs/phase-5.2b.3-instructions-release-audit.md | 2c58ce477cf7f3095d58223b0880da2476bb3c85406f82ac8441bf4c9894bc86 |
| docs/phase-5.3a-timeliste-content-ecosystem-audit.md | 7cf38effa6ef2a31b94e35923f1ae013490e3af68faf09e4aa935ca79c7db8f6 |
| docs/phase-5.3b.1-accuracy-accessibility-report.md | 9be65c9dd29dd76f65734a695da99fe61cb5f65a1ff361f1050ee91e897156ee |
| docs/phase-5.3b.2-mobile-registreringer-report.md | 5ef71ecb595eb92b4b9aa23a411fe9c974a530f4c68b2b920ce6c4f18662a71a |
| docs/phase-5.3b.3-blog-conversion-report.md | 12eafaacae99b8ee3a5bf02c461155ff8954b87c478ef796b89370a140f4d1a0 |
| docs/phase-5.3b.4-specialized-timeliste-pages-report.md | 5d407d35c69af44f1e569c7b1f35be7b62b474c94f008fd1658be33535f335b3 |
| docs/phase-5.3c-timeliste-ecosystem-final-audit.md | 9c10c6cc015adc69d39be800effc88327bafac456be2e9b1f7565e912e7bf00b |
| docs/phase-5.3d-timeliste-blog-final-improvements.md | 934f07e7a1b8526e59514128307cf4c64dd1bc2b63178594862e7b534c56c3f0 |
| docs/phase-6a-faktura-ecosystem-audit.md | 6bb29e09fe3509cc58c1494b428140abc34ed0beb817bbc381315a74035c49d6 |
| docs/phase-6b.1-faktura-accuracy-editorial-plan.md | 78a9bd375dab79f89af879849b432b2f00f3a4363d40c38c50cb227bfc0e5842 |
| docs/phase-6b.2-faktura-requirements-examples-report.md | 1f75cf18d59a4d5025561520d2bba1b1f477b0a720929e9496d016b744522bc8 |
| docs/phase-6b.3-faktura-workflow-article-report.md | bf3fa502ed2340361dcd6e6e6dd0d7297219931de358f54e5fda7692912d5cc3 |
| docs/phase-6c-faktura-final-ecosystem-review.md | ec0508fdf83bcb759f25782504b8d221abb8b8980ba53d867b54b0d40bb2148a |
| docs/phase-7a-tilbud-ecosystem-audit.md | 8ee397459140a17a95e7856c82f22bb0dd8c5d1a1ab2a9ac8ec9b78b028b17cc |
| docs/phase-7b-tilbud-accuracy-contract-report.md | 293022997b4fe16941ef67f1bc2746f887d1ed68f7e8016179419ed33a007bb9 |
| docs/phase-7c-tilbud-example-practical-guide-report.md | 0e4145557b581aa0adf93a795c0fff7f12403dc07b81fc1b70ba0c0c33c51886 |
| docs/phase-7d-tilbud-editorial-refinement-report.md | 6446476de209eadf2f72226d5e86f3689feef35445f3319071d605dac4edfc14 |
| docs/phase-7e-diagnostics/browser-accessibility.json | 3b614c947e3e37cee092e7ae4d33243789f9e8a21910f5339b5d5841fdc0c897 |
| docs/phase-7e-diagnostics/route-link-seo.json | e00497f8a9dcc918b4e0b796a59d6474663f2eb403f1a819c2c919998f171dd8 |
| docs/phase-7e-diagnostics/verification.json | 2205e7bd0f99aa84834e15a124fb703ae27d902c6610c8e9f25ed951d40b5954 |
| docs/phase-7e-tilbud-final-ecosystem-review.md | 95474f877fc59820ebd90100d68dc29fa4474eb2c0543564ccf3ad3f82fac139 |
| docs/phase-7f-tilbud-example-visual-pilot-report.md | e742a001fb8645fe9f1b84f1de974015dc96f17aa6d0568643f17f7ce64ebfef |
| docs/phase-7g-tilbud-visual-consistency-report.md | 8245f90d570c80d567ab816ee6b0512d2d634bf57eab80da5d8f3b58c639c031 |
| docs/phase-7h-tilbud-production-verification.md | 5e6f99534914fd4ecc31b9e64495bd8261ced6dc303c9766f82abc48a2358158 |
| docs/phase-8a-diagnostics/checks.json | dc0607326d704addcb131f0df910b33584ad2badb9466e4206898b3713cb52df |
| docs/phase-8a-diagnostics/inventory.json | 66cdb7d782721a7bdb7b8220a3995fd0a538ae86cd895f5f92a7af78ab92403b |
| docs/phase-8a-faktura-ecosystem-audit.md | e51e5c75b5605ded6c6fa7bfc81eed5f03b65597048e8ae5b46e13f5f4d70c58 |
| docs/phase-8b-faktura-example-visual-pilot-report.md | 1744955c819c9ec8689dd7bb668fee6bcd2bda9ed0c368429a29d2f41441f18b |
| docs/phase-8c-faktura-creation-guide-report.md | 31b19a1c2e79fdf340cb9efc6d296a1023fd352b82c429371043a1cb50ef6eb1 |
| docs/phase-8d1-faktura-requirements-visual-report.md | 814b532894b347fa84467f3b6e968c08599dd413c2cd40e3af9664190269c779 |
| docs/phase-8d2-faktura-editorial-linking-report.md | 41013f8910013f0e70ca00eebd740f406931050c6de18de251af7b1155288452 |
| docs/phase-8e-faktura-final-ecosystem-review.md | 795a7f075a690476ee89e3f78aff6c46e2df04e3ddaba1e268cc3df6ad0c1c7a |
| docs/phase-8f-faktura-production-verification.md | c6580fdaa8e86ee49a165ef4bdb757ab40d38a22814462585815c21b1e8c4880 |
| docs/phase-9a-kontrakt-ecosystem-audit.md | ca53976c36e382eda20699326a59e7e5de80a7b15da6a7d87ada400dc9eb9d1f |
| docs/phase-9b-kontrakt-content-upgrade.md | 058bbda9c066c66c91641e713490222469af08326e6f4ae609cce09053d0ae1b |
| docs/phase-9c2-contract-visual-integration.md | 1d9dde628f35da629f7dc4ded9d0e9a41b4f78e2ff0c9792497dc103ce3f9bb6 |
| docs/phase-9c2-review/accessibility-results.json | f844e3daa0990b9fc281253d151fd4bdd656697a116b61ad766ef65bd9b9900c |
| docs/phase-9c2-review/accessibility-verification.json | a9ac14f2ad4ffda0f4de639c079dbd1878ebeb8df9ec510a51d7fc02cc88cdc1 |
| docs/phase-9c2-review/asset-inventory.json | 8df1a29da4570b2f14dbf386f22ae25b66b8c3606e2d8b811cc3549ac7a6e44b |
| docs/phase-9c2-review/baseline.json | f04e0831eb9612d0b78dfe8ade67d7451021800e379e1fcdd1fcc5d64c90e859 |
| docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-1024.jpg | 298f9a2f4ab19e228d4f996a4591f666e994151f15002515c1f1280111b7be22 |
| docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-1440.jpg | e22187d00b9b093fff81570787c1243af331e83b5ed3f46439a50c183aa4bcbb |
| docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-390.jpg | cb404fc2f91e987ad99747836da4ba247643d539d837b592fea1758a77cd9f9f |
| docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-768.jpg | ac88583a63473710e8f1cee61d2b0b985dff2e796b4bd7c2b32a80f973c7928e |
| docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-1024.jpg | 6b8937c2d9463405481a9c325b1731969c4bbf4ecdd419e9d07d5c2a58537258 |
| docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-1440.jpg | 3762733a40f16ab35c06573b21356356e969ef1c5bdfad6cb33f9f1a2b3aaa76 |
| docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-390.jpg | d1869657630290c7681f5ed5b4e554b0c0693a3fe5af59b4056d1bbdf4bbdaa1 |
| docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-768.jpg | 5de94c3d83149306b18dedfca11d8bcfbff6e7a0f298c5e3af49023f40b29ff0 |
| docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-1024.jpg | 917f482cddd6c0dc140e3cb9f0875d42b7a5ad01eb4ea97312d27c2db3ccd50b |
| docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-1440.jpg | 19a089bb40a83f97f13f37605780c612ef294f11c4014efec0b463c8bf26c206 |
| docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-390.jpg | 7b5345b883d0459e3fb5c28986e7566aabef1ee4df5a4a48adf40b52751bf1e7 |
| docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-768.jpg | 224609df0ec15ddd705b2c08af69ca1dad03be5e39031d039d5a065d52b7c8ed |
| docs/phase-9c2-review/browser-results.json | 1dd0d4984f74b7c83b072f99285e03ca1e6f97fd3ae03bb3c64d73d11c891b68 |
| docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-0.jpg | cdc98662b817c345a269b8af6b5f79b6fe36dc1961a3c6fbb86703dedde32af5 |
| docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-1.jpg | aeb1f20904efe9e79c9e6d297f31e1ca1199fccd38c1baceb57a932d51f6fbcb |
| docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-2.jpg | 6ec7bf2d2f606640bb7f025715fb3d31771bb850fb632a9631cbf4ba45d8036a |
| docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-3.jpg | a4ad2dd76c09ac13fd9a69a03be4274bf261a3fb6f66cb85ae4555f086878e42 |
| docs/phase-9c2-review/detail-blogg-nar-trenger-du-kontrakt-1440-0.jpg | bd05bd1beb3651e57c68a0dbf052ff5960a0b827e78dd67c44dcf35e25ea978e |
| docs/phase-9c2-review/detail-blogg-tilbud-vs-kontrakt-1440-0.jpg | 492992712ec8b1aa65b07321add9dbbfe26ae676d5b7a67bd316f0c061a4532b |
| docs/phase-9c2-review/detail-hva-skal-en-kontrakt-inneholde-1440-0.jpg | 5fbf0f976f84fdcd159ef858080a81042003b57d6416354abe872628859102e1 |
| docs/phase-9c2-review/detail-hva-skal-en-kontrakt-inneholde-1440-1.jpg | 359e8977ca1950eb4bf713dcc967974f5a9a90c3290fe7bd3d6300a2d256e2e1 |
| docs/phase-9c2-review/detail-kontrakt-eksempel-1440-0.jpg | e9750786f132f9b1848c75adbfcda7dcc2e64e48347791f93831d807b389bfc5 |
| docs/phase-9c2-review/detail-kontrakt-eksempel-1440-1.jpg | acdd4fdeeac04c454396d06c8dee21e39b3f67b71ac5210c742f65041d271239 |
| docs/phase-9c2-review/detail-kontrakt-eksempel-1440-2.jpg | 7b381464be1a6fe2e2f6f6e3c9def902690165066e90205f38d40642a714828b |
| docs/phase-9c2-review/detail-kontrakt-eksempel-1440-3.jpg | 6477531179ec3fd0fd256fa5c66a5bc24b3ed2c0cc8f28ee82f5be634bc8e6e7 |
| docs/phase-9c2-review/detail-kontrakt-handverker-1440-0.jpg | 66e1e4e7639fc8b2b69ac97fc6b1186958fd7ee838326814cb0c946c22a8b459 |
| docs/phase-9c2-review/detail-kontrakt-handverker-1440-1.jpg | c179897d49750ca6d77221db1bac4d0ac62cb0e732b9d4dde35f9ce2ad1aaa14 |
| docs/phase-9c2-review/detail-kontrakt-handverker-1440-2.jpg | 1a6b1363684ad50a9d1bfba4a817bbdfb8f933c2638e153a0c532fb842ee2fe4 |
| docs/phase-9c2-review/detail-kontrakt-handverker-1440-3.jpg | 73f3fa79310494698327dfe60c75276e4f0e3b7f12f843b6ec5e03ab710dedbe |
| docs/phase-9c2-review/detail-kontrakt-handverker-1440-4.jpg | 2f9971e3ba34fd62aa1cc081ac94e26536b71ac49cb94371bdcc8db7ab05f595 |
| docs/phase-9c2-review/detail-kontrakt-mal-1440-0.jpg | cc938bf57f6198205f23d84b71bd7ca6ec5d2612c08bba25d737a68e5af8aecd |
| docs/phase-9c2-review/detail-kontrakt-mal-1440-1.jpg | 50752f297eb9709b3c808e1f75e14c5f60a893a14436f26b4fafb9fd4a03098e |
| docs/phase-9c2-review/detail-kontrakt-mal-1440-2.jpg | 92c96469dc081c525382e8ee8be4741e2aa121108355de834fc321b73c45df10 |
| docs/phase-9c2-review/detail-kontrakt-mal-1440-3.jpg | 38799e6965767890e1667095afe53b2d69484b23a54226b5f4c58b297b4c2b65 |
| docs/phase-9c2-review/detail-kontrakt-mal-1440-4.jpg | 2a217130d9d8abcaba75f39bdd49fc6017b06f001d33b2633a18f96583749407 |
| docs/phase-9c2-review/detail-kontrakt-mal-1440-5.jpg | c3b6daddb51e4885560ca037ec4b0ad67e8c6ba9257ebc809ea8a39c18764752 |
| docs/phase-9c2-review/detail-kontrakt-mal-1440-6.jpg | e1f6d7e14e2f72870d1dd99e51c26202814ab81200ee772c498052c3fd1c2a61 |
| docs/phase-9c2-review/detail-kontrakt-mal-1440-7.jpg | d22f65240e158b677a60bc0a1110b1e3d127a07ee48471d612acfd285ac3c865 |
| docs/phase-9c2-review/detail-kontrakt-mal-1440-8.jpg | ffbaa88c8312faf208ab4e4af455cc54c35a459d076ee1c015728e3e1f79387e |
| docs/phase-9c2-review/detail-kontrakt-mal-1440-9.jpg | 4e00247266ddb94f3cc0413dc1da33d1ab02701d94cc2e37a49e705e9695d488 |
| docs/phase-9c2-review/detail-kontrakt-mal-390-0.jpg | 165019ee68e60faa699335b47516439218f41032bdb1eb3101817c829e17f6c0 |
| docs/phase-9c2-review/fakturaprogram-gratis-1440.jpg | 4747b5a93aea4d0c28eb2c3020282b96617b09b08982a21b7e7fb37bd663f609 |
| docs/phase-9c2-review/fakturaprogram-gratis-390.jpg | 2024cabd5b7635af52d6c9d9def6fdf0fcb5634165c40d7c603484c46f20f71b |
| docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-1024.jpg | da1f8d62b59a08a167ed52f3df867c66feb31acc48a578c7c7c812837b746906 |
| docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-1440.jpg | d7b59b7cf00ea224b0beca9ee12b655dc592653bf3b5a3766993c05008cff11e |
| docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-390.jpg | d00030e45619d02c87cfd14fada9f9a05ed1fb9c5dc6ad270c5a6988780f2a8f |
| docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-768.jpg | aa2605f185cea46c4448dccb2e5ca5441dfc5542ef0f602053b00584aa0cb09e |
| docs/phase-9c2-review/kontrakt-eksempel-1024.jpg | 02b47ad1d9474b90b5618cd3a3272ad5485f97e27b96d112aa8f3a415de975e8 |
| docs/phase-9c2-review/kontrakt-eksempel-1440.jpg | 2ba88b21af8eb54796fdc929a9b69fed7bf75100bb453ee12204fe9f5e89b4bb |
| docs/phase-9c2-review/kontrakt-eksempel-390.jpg | d086ddecfa2426b000e479f5d87bae942a5ff68cfa014881f9d1ac6ddd297890 |
| docs/phase-9c2-review/kontrakt-eksempel-768.jpg | 95dbaf4e53ad2482e45d749a56800e12334d2c93015f2ccbeee0d0be3d1356b6 |
| docs/phase-9c2-review/kontrakt-handverker-1024.jpg | 1424220d3e7a3fde05f968515f4b243546346eb4355886e52c9ff75662a72c7c |
| docs/phase-9c2-review/kontrakt-handverker-1440.jpg | 27e951daa998599786b14d73177235d473b803c7db08a995c1ddb2ebfa3b8eac |
| docs/phase-9c2-review/kontrakt-handverker-390.jpg | 48753a5281f68ccce4173ea1d7df10bf20b1717f2866a01774660fc740e4d2ea |
| docs/phase-9c2-review/kontrakt-handverker-768.jpg | f49cb580513c6e59cf0c9b13679a28d63565c1c86c568c53864246a4146dd760 |
| docs/phase-9c2-review/kontrakt-mal-1024.jpg | 8aee277eb35db10f81d39c463313c7452a5f52f553f736c27f3e4ca9bd0d58f1 |
| docs/phase-9c2-review/kontrakt-mal-1440.jpg | 0e9caac9dcdf692d6b6e6f2b0f64c4168d230741cda847ce8e05024c13527c22 |
| docs/phase-9c2-review/kontrakt-mal-390-top.jpg | 891bc057193a60a50580764cef8a379fa3e2ad7b61a0b8ae48a005acf8c8dc97 |
| docs/phase-9c2-review/kontrakt-mal-390.jpg | 8ff1860f66e84f387305f54c485606dc649a68479435efd48244ba99cb9c4d20 |
| docs/phase-9c2-review/kontrakt-mal-768.jpg | d49298f428799db04837f1f2d13c96b2d6cf9aac29511410632377b0aae3819e |
| docs/phase-9c2-review/navigation-results.json | e39a7eec8a4a410e4fa0ca56343c9f51f83ea7e8df7f74caeb83c66b5bd3f213 |
| docs/phase-9c2-review/og-hva-skal-en-kontrakt-inneholde.png | da6566f992a0b218c7a9eb11975d319e732ee4d2f5e4bc35d8da4fad764ce2e5 |
| docs/phase-9c2-review/og-kontrakt-eksempel.png | dc68458ec1045a0b3cee84bde7ac8cb5d66684ffc9ecd12df81c09698d8ea0c3 |
| docs/phase-9c2-review/og-kontrakt-handverker.png | dc68d198e32280527454f153f6d39f82ccc9b3bfc48e643dfe7ab99ee8eb8b2b |
| docs/phase-9c2-review/og-kontrakt-mal.png | e05bf31753714f4af128c6a5315e2e6ea11aee9a84854b399cc99279fc946354 |
| docs/phase-9c2-review/opengraph-results.json | 9827041dd9c4c6d0a08e0176bc34b500d1c465c83347a33758d12fd2bc7013c7 |
| docs/phase-9c2-review/optimization-results.json | 2b4edb9f70896acf50860f63e23355d81f057244c04b09ffd7507dd2fa0ab6cb |
| docs/phase-9c2-review/owner-review-desktop.jpg | 4023b0fa18cbc74f38dede541f04589cda0ed19a442af8d9f822734e88844293 |
| docs/phase-9c2-review/owner-review-mobile-invoice.jpg | a989094f056c02d7a33612354b9dc64897a622f7926da60c9f0017d743f11182 |
| docs/phase-9c2-review/page-verification.json | 84f8045ee820bd9fbabd5576d8543f1ed6539af119e1a4705ebe028919960985 |
| docs/phase-9c2-review/removed-trial-derivatives.json | 8009dab6d958b11ec24408b6b695b7146925c06b6baa1fe9ac789b6cb08c1a88 |
| docs/phase-9c2-review/review-blogg-fra-tilbud-til-kontrakt-og-faktura.jpg | de40106776f488a3bb900cb745c865ef599d6399d5b4183a6eb9b57bfbacc6fd |
| docs/phase-9c2-review/review-blogg-nar-trenger-du-kontrakt.jpg | d0c823c1f9c465c716a5cb290e48f5bcb74f8a848c240fad9f72169ea248ae7e |
| docs/phase-9c2-review/review-blogg-tilbud-vs-kontrakt.jpg | 951232c53294ea3824ec32a726386dc57015c2116e4e1b0b47a7148b4fe35dca |
| docs/phase-9c2-review/review-hva-skal-en-kontrakt-inneholde.jpg | ed6396c9e9ec1663fd22c8d986fc45b3d7e2f32debd1ba72c0ce8fc01f5a1e53 |
| docs/phase-9c2-review/review-kontrakt-eksempel.jpg | c014fac6812f7d4653c2fbe1de7b9429f7184611edb4973d3671bc1d3835cc1d |
| docs/phase-9c2-review/review-kontrakt-handverker.jpg | d76c50b041bebb015310b99526bb2b053c641f061f6d4948137d02b416942734 |
| docs/phase-9c2-review/review-kontrakt-mal.jpg | e7bc10568cf29f05da863e3d00ff388cb14eab2bce79a0852b93e5a2236b37f7 |
| docs/phase-9c2-review/tilbud-mal-1440.jpg | e6ab80663be5cb6dcad62cae46366e64ccbdd889d45ae5be5fdc0d3fb3148542 |
| docs/phase-9c2-review/tilbud-mal-390.jpg | b3d41931a6bb4a92c1d4b13c3167fb06bbdd80d3cd0e5aa9f89f8c7c2d7b5490 |
| docs/phase-9c2-review/timeliste-mal-1440.jpg | 257025175e0694484c4f432021b55ecf5c0a56f9538a128930d78aa5ed8b6778 |
| docs/phase-9c2-review/timeliste-mal-390.jpg | 5870031a9e24fa4b7667dd7d18955c2ee635fc662f35eb4d3bdecba7ca2f8471 |
| docs/phase-9c2-review/verification.json | d745353626a7b938a5d2c22507ca6f9a85b5db7c2e75e0fd3af00a779f876030 |
| docs/phase-9c2a-invoice-copy-release-gate.md | 1c3447152ac99638ac166faed33327b7913ad73595389f3373191df23d542873 |
| docs/phase-9c2a-visual-quality-correction.md | 4b31ce614d762322fb32eccf67f5dba85192a6418b893dfce3546fab68f315f7 |
| docs/phase-9c3-contract-instructions.md | 57e67902bafab758fbb4f863f305edb0ad31b9ad74c8b63150fccd1920e8e8d9 |
| docs/phase-9c4a-homepage-redesign-proposal.md | 321ccc14081059354a8c392008a2ba52a26fdf129fd2f3a3aaf58e71b9df7e05 |
| docs/phase-9c4b-homepage-implementation.md | 029fd1754429bda73b6fdc01a42415e6ddb73a9c9edd8132a2261d747f7f78c8 |
| docs/phase-9c4c-homepage-restoration.md | f7491c27e68f2698a91dc6e755ce76351af4336479f664076025136f60a7e0db |
| docs/phase-9c5-contract-seo-visual-alignment.md | d90ade3ac350765298d0796a8f20e79a3dcd957d90eec7362bf3a083ce57eb6b |
| docs/phase-9d-final-website-qa.md | 054e20c5648facb17624e43e84a677baf9b04223531a5a6111f5f7d8a108c62b |
| docs/phase-9d1-contrast-remediation.md | 9382c314d2da9bc8a01b851d4056ed44ec371143dab67f151ac11fa180d78a3f |
| docs/phase-9d2-seo-accessibility-cleanup.md | 9ca916facf1255cc172b221dee2652eae2e0e2ddc21a8c89de933a03fe0a1733 |
| docs/phase-9e-git-release-candidate-preparation.md | 0546195c16b646cc5ea45d8133d09af58ba03a76fd41aa994e95a20b5b418305 |
| eslint.config.mjs | 870f1adccecf3051cbcd9fd307cef51d7633cf510979c181a81f4b1797273493 |
| lib/invoiceProductMedia.ts | 511a20fd65beab00983252e213f8998a7de91652075d3d50798fc9475df18af4 |
| lib/siteUrl.ts | 03909cbb1bd8ab762f11ef5041fbe624afa74dfef3661273e2d465ab1333f82e |
| lib/socialMetadata.ts | 1d464e0e3781e0059053c818f684a0bfc948e65ee51e5af9a551cbe7204a37e1 |
| lib/tracking.ts | a0147ea24eea9deaebef63b0828840d99982195b9cacced582f22bfe282c2e73 |
| next.config.ts | 614bce25b089c3f19b1e17a6346c74b858034040154c6621e7d35303004767cc |
| package-lock.json | 07b1844e5f7d4661fa6cf9a5df9996b79db8b6c30b6659a847dcde737321c2c3 |
| package.json | 66cb8b4017ab561e92ed4e95bd4eb35cee3b3dd2e2570f56d74f14cc236c6aba |
| postcss.config.mjs | dfac7ac2d86d326a0e5adb024e7943c181393ed17a5fcb8f0315b24c7da6ddde |
| public/app-preview.png | 20bc85643c90e4f2af8a49cb874e9e2801a2dd68b0b7f675ace1760c601ce28a |
| public/apple-touch-icon.png | 88000dd76782769cfac68385d74be85ca94b31851029d34a63a0776165e2160c |
| public/downloads/timeliste-mal-jobbleder.pdf | 42f54b77a0813ad78cb4269c0f1d3b8da6efef0154a2a093c17c639fe2381c48 |
| public/favicon.png | a9c901d4df27d82bb3c8b1a639e768a69cb3e7693f91a828bcdbd2dbe16e26d3 |
| public/images/product/docflow/optimized/jobbleder-home-document-flow-940f0666f4cc.webp | 940f0666f4cc38e7a0d04bc2fbc585aec55bca867887f72f81e5226c1f65882e |
| public/images/product/docflow/optimized/jobbleder-home-document-flow-compact-a1de69c9b05c.webp | a1de69c9b05ca4ce85c255cd17f94331b5d96fd50c5f26274f1d5981750b9b9e |
| public/images/product/docflow/optimized/jobbleder-home-document-flow-mobile-3dbe42d3e7a8.webp | 3dbe42d3e7a8adc3dc605e87e7687d2d689ffc1e0421afa6b2c2c88434895705 |
| public/images/product/docflow/source/docflow_cropped.png | 77d80a3be71c29e689e14fe63bda901880f83b1b0e8626a3e92733f7bc777866 |
| public/images/product/docflow/source/jobbleder_docflow.png | faaad50c687dd56425089edb97c91b1d9991b35c651430977402e553e70f8442 |
| public/images/product/instructions/optimized/jobbleder-instructions-contract-form-de70574904f4.webp | de70574904f48e8b39a649032533094abbcd6d48e14bd733db7f7224551ac986 |
| public/images/product/instructions/optimized/jobbleder-instructions-offer-form-107c14b7f6a7.webp | 107c14b7f6a78d1ab2b86f7fe537437e970edabbe9ae0da0d054f5eae4b9059f |
| public/images/product/instructions/optimized/jobbleder-instructions-registration-extra-63ebddd47c98.webp | 63ebddd47c984aac685c0bc076c26af0945239a282fd9b1d5cb0817c94f4fd12 |
| public/images/product/instructions/optimized/jobbleder-instructions-registration-form-4c4d4c2e2ae2.webp | 4c4d4c2e2ae2d3b300d4bd93ddf832f1adc2a9672f3292c6852fa1d29721c8fc |
| public/images/product/instructions/optimized/jobbleder-instructions-registrations-saved-1ef20a66e195.webp | 1ef20a66e195876bb4d08c6ef7856e3f7f864ee4f62237da337d73c2c6af72d3 |
| public/images/product/instructions/optimized/jobbleder-instructions-timelist-customer-518f740d075e.webp | 518f740d075eaa070deff4ae7ed81ace30790c04c3a21849676c9fceffa3d841 |
| public/images/product/instructions/optimized/jobbleder-instructions-timelist-import-345cd94ba109.webp | 345cd94ba109e188cdd474d5ef1b62a889f407a6608891215c376493eb791187 |
| public/images/product/instructions/optimized/jobbleder-instructions-timelist-settings-c8c96fdde783.webp | c8c96fdde783f1002a303bb93b6173b5fb291761aa887076f077e1c78d33c5f0 |
| public/images/product/instructions/optimized/jobbleder-instructions-timelist-setup-8e71ebb7456f.webp | 8e71ebb7456fc6f604b481cc66afb06f1435a2166813d1bd86b259ce840a772b |
| public/images/product/invoice/optimized/jobbleder-invoice-customer-a819f5c0ca04.webp | a819f5c0ca0451278140685431da4038c7ada4504b2c1478fafe5d0fee68cbb1 |
| public/images/product/invoice/optimized/jobbleder-invoice-editor-80c02f47c4d3.webp | 80c02f47c4d38044659f596e34b993b919a38fcb7a9b3638d2458b52a771959c |
| public/images/product/invoice/optimized/jobbleder-invoice-editor-mobile-customer-d8eee62a318a.webp | d8eee62a318a10e025eab64c11a053d5f9f54474c41228d8afe7f80eede7220b |
| public/images/product/invoice/optimized/jobbleder-invoice-free-8239cf43dbea.webp | 8239cf43dbea7079c8545bb34445cbfd7de99f827442761e79a4c286595bf5e9 |
| public/images/product/invoice/optimized/jobbleder-invoice-lines-e59165029d4b.webp | e59165029d4b29fffade062cd42f11d3d20e43f407da0b3742cc59517882f8a3 |
| public/images/product/invoice/optimized/jobbleder-invoice-premium-clear-c94ecd44cf6d.webp | c94ecd44cf6da6113d0d3f0a667e5781a9617d6074e8c141d6fc5ab8b2e99ed7 |
| public/images/product/invoice/optimized/jobbleder-invoice-premium-logo-fe289b390386.webp | fe289b390386a21bf7de42cfcf8d96abe3852f0b45b8e68f0993f8d72dc5d418 |
| public/images/product/invoice/optimized/jobbleder-invoice-totals-a06d77a998da.webp | a06d77a998da4345db210acc71dd1844f7feb84c3f05e421d46a3a9aab07c6c7 |
| public/images/product/invoice/source/fv_free_watermark.png | 23630541d4de63bae65cb219410102e44106969d0efeca238799dc050132d53e |
| public/images/product/invoice/source/fv_premium_clear.png | de8b21d31182cbf0864d447e9065cf1035ba3c620e3cff053dc8f017bff73399 |
| public/images/product/invoice/source/fv_premium_logo.png | 8f38ff27ad2c9228483e1784b80cccd873d8ab8fae218804860e14923e0df49a |
| public/images/product/invoice/source/screenshot_fv_edit.png | b7399cdfdebc5aa009b80bcaf0af598cad1bf65971984370f2af30e0ae5d54cd |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-b2b-9a2b3b4668e7.webp | 9a2b3b4668e7c68f0f8b36a96e1a76d505984bf5d0b26e4133f6d51b2b3042d4 |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-b2b-c732250ada84.webp | c732250ada84ac92e209bfdfaac254bf4fd0b98ee885eeca984b39aa88632e97 |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-hero-cbbb9ad4befa.webp | cbbb9ad4befa3568ab6844bc6b4ba66c6bae92499c1845ff0619c6aefa1c472e |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-hero-faee5c2ab7ef.webp | faee5c2ab7ef451dc5af9cfd534965c2e5a9e07ca7a21182ed60b349a280e7a8 |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-invoice-326624105cfc.webp | 326624105cfc596ff7cd43adab4fd4c1eb8414fa087a8ccd8b03f3fd187c8f18 |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-invoice-mobile-5d4b1a2ab159.webp | 5d4b1a2ab159ee7b26882559e492aee8a82b9fdb252ec19d11d9fbe841887605 |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-invoice-mobile-a038f2aeef10.webp | a038f2aeef10938f0c49333575bf654285bf942b6bdb7950784e19783023eca9 |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-materials-9ff1040c096a.webp | 9ff1040c096ac57b0905177c10a67666aef2b96ad3a653406c6622f6f3c367df |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-materials-ac7fc43e9269.webp | ac7fc43e92698a1af1610f94dd646a79223d32fc1142335d5cfc0741aa0ee2e3 |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-offer-action-45c573d688c0.webp | 45c573d688c0f7310b2d084b63f53afadf0d772fadf7b603285929e957244673 |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-offer-action-e5744404ead6.webp | e5744404ead6bbcceed0b8a49135e988d719ea072600c166053ba2630e147ada |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-offer-c9b47a50e629.webp | c9b47a50e6294ab0d8df35a3284e08f3ae1589813f281f2d91088f5b474c013a |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-offer-ca69d638cd2f.webp | ca69d638cd2f34719bb2f172c4d556bcd291b891e06e77d9148e045409ae8725 |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-offer-overview-e2387e1b3c82.webp | e2387e1b3c82daf66a8c5692058e57537a08e35c952fa8bdceb5ab2a968f5c5b |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-payments-632b3a9f8bfa.webp | 632b3a9f8bfa6c8865c91baaba99b3a4bad30ed59f2d8cbe47bb9c33009acb73 |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-payments-d3df25846030.webp | d3df258460303cd35013532078e0d5cbd450c0b6bbef332ba1177ae7b291b78b |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-pricing-0017bd7a2216.webp | 0017bd7a22164cfc472898019e3e56e44cef76c6f5ce0906f53abf31abdd4726 |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-pricing-c40023acaa65.webp | c40023acaa652a4f75c9e32287b322b0d4082c2689cb4cf802f5c3c8bfeb6b35 |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-saved-b2-b-df3ee5ae9f1d.webp | df3ee5ae9f1df4bf7677d8ee56168bf40cbf51aaf779a845ece9c227f6b859de |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-saved-b2-c-b8ceec4e775e.webp | b8ceec4e775efab9e6a3cf166aae92217d899d3bebb0615dc63fdd8a7cfc4ced |
| public/images/product/kontrakt/optimized/jobbleder-contract-2-work-02fb97838ded.webp | 02fb97838dedd04fb049471dde507656b692d2920e18cf29c5fc685956d532c0 |
| public/images/product/kontrakt/optimized/jobbleder-contract-advance-1e0f477eb7e3.webp | 1e0f477eb7e3dc7e0f340c33103a86a11e295cb2f9b5c8d03590cb6297e4ed3c |
| public/images/product/kontrakt/optimized/jobbleder-contract-clauses-e1b447e61a33.webp | e1b447e61a33254ac14d5f852fa7c313f617e82fe9d25804fe8c632fc1b50fe5 |
| public/images/product/kontrakt/optimized/jobbleder-contract-hero-11f4f7338a0b.webp | 11f4f7338a0b95218a976b4c39f0ccade6451c71de69bc7c397c3308913aa252 |
| public/images/product/kontrakt/optimized/jobbleder-contract-hero-mobile-b5101a336cae.webp | b5101a336cae30777fa237c4a70dbef5b8366e7b0753504c2d85bdb087943fc3 |
| public/images/product/kontrakt/optimized/jobbleder-contract-materials-be1c1b83a11e.webp | be1c1b83a11e2c3e094c4fdcf4b8e7505ee9bc352c3139edee053fec4dc57e9c |
| public/images/product/kontrakt/optimized/jobbleder-contract-payments-f96f107da0be.webp | f96f107da0bec2c15302fd0f68d279e52b6665ab7c1fe143fd5a67cc78f98cc6 |
| public/images/product/kontrakt/optimized/jobbleder-contract-payments-mobile-b3e033dbf6b6.webp | b3e033dbf6b657dabd72f868d2194401972135d76a556f5ec0fb08d0f18331dc |
| public/images/product/kontrakt/optimized/jobbleder-contract-progress-b47e4e1c1c86.webp | b47e4e1c1c86a249b3819c6946c1dde781493be58e10a5b14577fc72861458c5 |
| public/images/product/kontrakt/optimized/jobbleder-home-contract-192687f50086.webp | 192687f5008649ce26de28954e44e4531a919addc1bc709c4639b1170d2a913b |
| public/images/product/kontrakt/optimized/jobbleder-home-contract-document-249c17de7105.webp | 249c17de71058ee080dfa006e32fd8df0baa6161452bc511bd2569fa288085ad |
| public/images/product/kontrakt/optimized/jobbleder-home-contract-mobile-6413439017d3.webp | 6413439017d3debf673a3ed6ade39031060a5bed9c56bac963621beae1eb4431 |
| public/images/product/kontrakt/source/contract_from_offer_edited.png | e3567b7b2a17f248d8cc82d8cb52d51c342afc7dc04e0b640cc760fdc0aeb8bb |
| public/images/product/kontrakt/source/contract-2-b2b-form_mobile.png | 0560b4d63c752490cbc53c029e25b67ac0cf533076588efbbd33ea59e721ed08 |
| public/images/product/kontrakt/source/contract-2-b2b-form.png | a17b970e6e90896773e427aa42e403431d06722adeca20a47b110e88909c730a |
| public/images/product/kontrakt/source/contract-2-b2b-in-documents_mobile.png | 3cf7f0c7c0eaf722f48b3a8f125a98494fbb817215010187237b4bccc0833a58 |
| public/images/product/kontrakt/source/contract-2-b2b-in-documents.png | 78234b4b07105c516de9230ee9d2d71debee69345e7e636e0ca8e2db8c39bf5f |
| public/images/product/kontrakt/source/contract-2-b2c-form_mobile.png | b39bd3952cdfa65fc03c023269aa57610a120ec440598c51fdd7b9e4957310ed |
| public/images/product/kontrakt/source/contract-2-b2c-form.png | 9a65c858430e6e0a3e71d6721445272a19703c480c7228976bd082acdbf896ca |
| public/images/product/kontrakt/source/contract-2-b2c-in-documents_mobile.png | 939db4c8bf535b2fd4e30d3a95d3ddfbff796cd1bd1acbc58cb3a18421be8aa9 |
| public/images/product/kontrakt/source/contract-2-b2c-in-documents.png | 4354209fc5be278cc01e3f8b4c0ebb75bfe1a4e93b62fa8fed0f1fe6d9108800 |
| public/images/product/kontrakt/source/contract-2-from-offer-mobile.png | 40dbda87127202b2c1ed110e34a13e6fdc4759c428f945e5e40cde59f51681f0 |
| public/images/product/kontrakt/source/contract-2-from-offer.png | 89467e19224b4eb8113a566ce6801528b77a1bbc7f8915efb127b151250b2540 |
| public/images/product/kontrakt/source/contract-2-invoice-conversion-mobile.png | cdf219f3046684a473a284322741138f9fff062c052c1a0da3b12cd310813a51 |
| public/images/product/kontrakt/source/contract-2-invoice-conversion.png | f4563a540384a5a51f8475bd20da07fe6ca23befad93da0cfb68cb095c7115b5 |
| public/images/product/kontrakt/source/exported_contract_preview.png | f9f3480a06a9e01377203d40082d0e510dc7654c9af6a99c6f696c2d1c80b933 |
| public/images/product/kontrakt/source/invoice_from_contract.png | e7c3e017c129eea93e17f10968fae46a6cb8d5ea0ab4ecdaeb1985dd6e925dac |
| public/images/product/kontrakt/source/material_costs.png | e346a385a826e90e8773fac778dece0c0f66abd749f58df3dab7832812d333d1 |
| public/images/product/kontrakt/source/new_contract_form_time.png | f5f4c724494977bab002dab398d7094f660fb6fbbb69fb367d5874ca1c98952e |
| public/images/product/kontrakt/source/new_contract_form_with_advance_percentage.png | 44cd12def8b4fb4eae34bdd02ddd47f11fb1d7dc29c849b6520e5b1a9e3c31b6 |
| public/images/product/kontrakt/source/new_contract_form.png | e296a779eb71310fb127b8dcb140b11ba8cfe873a7be49a46c9741c12b9c0ca2 |
| public/images/product/kontrakt/source/offer-to-contract.png | 0cd936393ade8c16cb249565f28f814c155cc65f1514d39f299a30e090162a37 |
| public/images/product/kontrakt/source/payment_base.png | 0c664b7c2db219e352cdc7e259432a28f0727efc600d6d47d9cc6edd5311aa5b |
| public/images/product/kontrakt/source/payment_methods.png | 741be217c8ae57d64484ad17c6e098612110224315751cd5948400e5ce09a375 |
| public/images/product/kontrakt/source/suggestions.png | ac6af15b73d35dd6cdac367a8e5b160846f3f24b92180ff6610f08acb47cb394 |
| public/images/product/kontrakt/source/tilbud_to_contract.png | ec097b8f9b9b90ff854c4bcee195a7e3baa4e069e2708d4e5f89cf01395574d5 |
| public/images/product/kreditnota/source/new_creditnota_form.png | 4057f7eefba6706b7bcbe9e21e4cc37f50b0c374a74fa426354d3466d3393f2f |
| public/images/product/mobile/optimized/contract_create_mobile_01-9d95dd5a24ea.webp | 9d95dd5a24ea90304423402b451cb6104b972f2359bc7d24fa4f5a65ec684f81 |
| public/images/product/mobile/optimized/contract_create_mobile_02-d1dd24a06489.webp | d1dd24a0648996f66b0a5d45dc4ed40e7e0f165921bd678fceb74c4a6e20d6b5 |
| public/images/product/mobile/optimized/contract_document_actions_mobile-7615390c1d96.webp | 7615390c1d969294a2b403e2e6898794905e07771d8a32beb32a314bbc02f2ad |
| public/images/product/mobile/optimized/contract_from_offer_mobile-dc96091cddcc.webp | dc96091cddcca2c3d9fd4024103923a62746316419a2fbb5a0ed0dd9a9e331e3 |
| public/images/product/mobile/optimized/invoice_create_mobile-26b02c459f30.webp | 26b02c459f309e12427fed8796d2b6338b6067b9f5d8fbe4af415eeda421839f |
| public/images/product/mobile/optimized/invoice_from_contract_mobile-4059b61ae977.webp | 4059b61ae97798617bc33028847ae3636d4e5ee36475dd2701754e336ba2e10e |
| public/images/product/mobile/optimized/invoice_from_offer_mobile-19b76863d679.webp | 19b76863d6794d05f1bf14ebc1a959415f8aa3f48b6d024a179c74024ff9ecea |
| public/images/product/mobile/optimized/new_offer_document_edit_mobile-3e7a019b8d5e.webp | 3e7a019b8d5e2c60477c7c7b04cfc3f44bb9f3f1b5d8154a938ef706a49f9644 |
| public/images/product/mobile/optimized/offer_document_actions_mobile-e6dc31f296e1.webp | e6dc31f296e10eb3b5fda3ead6e1e0f63932eb8d92158c014156ffcd1e34044f |
| public/images/product/mobile/optimized/registration_extra_km_save_mobile-4a67065d08f6.webp | 4a67065d08f6dbab2e26df072768cdeb7e1fe9a78fa9c45c1aa51eac7acee91d |
| public/images/product/mobile/optimized/registration_form_mobile-35f62cf2d7be.webp | 35f62cf2d7be0e8dcf7acf16fd6b315f6b09742ae82f48bd167a489c0354cc82 |
| public/images/product/mobile/optimized/registrations_saved_mobile-72fede332c79.webp | 72fede332c79c85ce6e65fdbf1598f23c9e1dab8d411504cc1e34dbe7acbd091 |
| public/images/product/mobile/optimized/registrations_selected_import_mobile-9c6dfb417ed0.webp | 9c6dfb417ed0229a9d445171e09f028787aabaed996cdaad041467622e10cf2a |
| public/images/product/mobile/optimized/timelist_import_result_mobile_01-6d9d6b4db8f6.webp | 6d9d6b4db8f6c677a66a8acd36df122b10da1eb7ee9e64d879f0d7d0a4ba8bc3 |
| public/images/product/mobile/optimized/timelist_import_result_mobile_02-b3d826797e8e.webp | b3d826797e8e4d8a90c3b213dcc7a2b5f50b218514ffebd846dd8346f007a6af |
| public/images/product/mobile/optimized/timelist_invoice_extra_mobile-89d3c1f3e42f.webp | 89d3c1f3e42fdf193760e21fdd579abc8a6b249da7902125c5a3306c6e94d82d |
| public/images/product/mobile/optimized/timelist_invoice_regular_mobile_01-2091c06e2ae8.webp | 2091c06e2ae8243c37e0f3aa544e3a8b9d5dbd70ea02a190723d5ff5e1108171 |
| public/images/product/mobile/optimized/timelist_invoice_regular_mobile_02-a77b7c05e04f.webp | a77b7c05e04f4e4e3cc839c4d7c4aae0b221644bf6da011464fa0490b624b6b1 |
| public/images/product/mobile/optimized/timelist_invoice_regular_mobile-aac888f9e45f.webp | aac888f9e45fa11e6a80a2d60f4dad7a94d41c0398eaa869c66c651b2077ddea |
| public/images/product/mobile/optimized/timelist_invoice_summary_mobile-f4b16dce374e.webp | f4b16dce374e7614853304de16a5ac107a4668795f8603042b648058f97ebc71 |
| public/images/product/mobile/source/contract_create_mobile_01.png | 686047811ae7778f2b7665a7a3e8dbae8fc161c6d14e035f19be7ef55a89e3d9 |
| public/images/product/mobile/source/contract_create_mobile_02.png | 26fe46576b00b06d609f40df780d5a5ba619a1d4753d06583c33b6740d984715 |
| public/images/product/mobile/source/contract_document_actions_mobile.png | ebd997bca0e899cd6e4edb6493d65d379390a2c96e4b3828ce3e0b7b30a9879e |
| public/images/product/mobile/source/contract_from_offer_mobile.png | 544a38ad2c43f995b3f2f480eadf8324451363aa548c01238c83a9779d3f3acd |
| public/images/product/mobile/source/invoice_create_mobile.png | b672830a35c21841bb784ca661b2735a65a77297cc60eff432a2d416e5101ba3 |
| public/images/product/mobile/source/invoice_from_contract_mobile.png | b6b51b0eb823475420f49edcf7d065329fc8d5d0f41ddc8be5285c680472e26d |
| public/images/product/mobile/source/invoice_from_offer_mobile.png | 2a62235c6e1e2da164f9ddd00f706ca68b372bc23094490d452808c70c6f7bf4 |
| public/images/product/mobile/source/new_contract_document_edit_mobile.png | 1c4c5217c6f712061da651550edf4f5584e2fcc534b3e809cae8c09f836ad4c7 |
| public/images/product/mobile/source/new_offer_document_edit_mobile.png | cfede2fe0eb2fe93d5002efc1185bcfb84d826d3a6ce6d5039e9c9201b047eb5 |
| public/images/product/mobile/source/offer_document_actions_mobile.png | 1df0683b67ebdd2a1260712cd0c46cec66e50dc6091bc8895a648e33427c46f1 |
| public/images/product/mobile/source/registration_extra_km_save_mobile.png | cdb59170b0b2300ff94da3a1306a49dedf8a8080c760c581382ed71108c1d80d |
| public/images/product/mobile/source/registration_form_mobile.png | 8605949792a0ce489755275df25a12cfe1d7308a4a7c9d5d8f29625172b2941d |
| public/images/product/mobile/source/registrations_saved_mobile.png | d6e82dc63557b779568810c3127ffaa84a2fde53ebe8ec03a25eadbec3bd1cdc |
| public/images/product/mobile/source/registrations_selected_import_mobile.png | 18ce2ffb8c60d484f20cdf744791baf6daa616c68bf8e2d4ce3196ea8f510b2d |
| public/images/product/mobile/source/timelist_import_result_mobile_01.png | 7ee87cef140b19271d91ef25dc8d766cd6e5245baadef06bee6fd4d4c7f1bcc1 |
| public/images/product/mobile/source/timelist_import_result_mobile_02.png | e66bd91a2a658a4527cbc9007d683ac0165f49e36e8396030125f6181e8e7b66 |
| public/images/product/mobile/source/timelist_invoice_extra_mobile.png | 3100a152207c3982a7c1049f9f7e875376cd90a1432b55f409b08d52da5009b9 |
| public/images/product/mobile/source/timelist_invoice_regular_mobile_01.png | 8346d2218a5e0341183ba54bc450a20ce67745cede12487c52c60dd648d86e1e |
| public/images/product/mobile/source/timelist_invoice_regular_mobile_02.png | 4831e43e3363633247b872dc766ba55e29f2d9b7ed380c0f40c99847eee761c6 |
| public/images/product/mobile/source/timelist_invoice_regular_mobile.png | 062409965a9944bf9557a8562126332642b7a01051ba42c839aecc1d6bf6842d |
| public/images/product/mobile/source/timelist_invoice_summary_mobile.png | 95ddb0a045840726b7e2f211dcd06bcb4a4c45bbb6b565aa16af349ffa8a5535 |
| public/images/product/overview/optimized/jobbleder-home-overview-e9a124620412.webp | e9a124620412c88875a2f78caf0527e3dda78bf4439eb61cbeb3bc628291fa4e |
| public/images/product/overview/optimized/jobbleder-home-overview-mobile-880aee00ae06.webp | 880aee00ae06fd024a6f3358c263e0f954a0b1ff1d509d35cb7036409de40741 |
| public/images/product/tilbud/optimized/jobbleder-home-offer-59f2cd7e7af2.webp | 59f2cd7e7af23e5a4f8cd4cf5145ada58931b17030c0d765fc14812d9cefb6b5 |
| public/images/product/tilbud/optimized/jobbleder-offer-contract-793f5eed04dc.webp | 793f5eed04dcc76eafd2d81e3605c82d42a9c362ef2c47458898c257bf94663e |
| public/images/product/tilbud/optimized/jobbleder-offer-contract-invoice-7847d3b65141.webp | 7847d3b65141426fabbb9ac6a9c69e2196e9a6ceb70fca30081f2144cf3c1e7f |
| public/images/product/tilbud/optimized/jobbleder-offer-contract-invoice-mobile-64fb6553081e.webp | 64fb6553081eec4b934674f978a4796f09ef5f1fbfce8382428380ef1f108d6b |
| public/images/product/tilbud/optimized/jobbleder-offer-contract-mobile-66905c4b86f7.webp | 66905c4b86f7378a3f20b36a955aef5b3b6c6a2e1a304a0a73cf87e216f85a45 |
| public/images/product/tilbud/optimized/jobbleder-offer-edited-contract-98807c86e360.webp | 98807c86e3602e16476c7d97b95eba37828f0b2a30e142f8e23ac9d2a8509674 |
| public/images/product/tilbud/optimized/jobbleder-offer-editor-efed9bd605e5.webp | efed9bd605e509d80602b8e916f674a06c08e61796bfad77b2afa20e98fd2a36 |
| public/images/product/tilbud/optimized/jobbleder-offer-editor-mobile-c86e5ebb7582.webp | c86e5ebb75828e7afb643c09dd895398ab078a0a519eb6bff17aa4f1cb31d07c |
| public/images/product/tilbud/optimized/jobbleder-offer-hero-3c424f34ca1e.webp | 3c424f34ca1e36c50761ab8d1021b673e6bd995772c7460b244a2fde53fbd125 |
| public/images/product/tilbud/optimized/jobbleder-offer-hero-mobile-7ef9a11a7c8c.webp | 7ef9a11a7c8c2a0e0cf1530176cdc53fd374c809c21f11f07abe41b5d493e37f |
| public/images/product/tilbud/optimized/jobbleder-offer-invoice-825bce28603f.webp | 825bce28603f2d4dc84baec19e50915ac9ff1041b70b9f142e216d7422dfc4a8 |
| public/images/product/tilbud/optimized/jobbleder-offer-invoice-mobile-dc98f21e88fc.webp | dc98f21e88fc7e9e76bc17778dea61bee8af4426f1d6a6f841993d7c906c3fba |
| public/images/product/tilbud/optimized/jobbleder-offer-pdf-085c0b3a1244.webp | 085c0b3a124432ba76b6e6ff9070bf59dd97f2489bb8a6746ccc5404c432fae3 |
| public/images/product/tilbud/source/contract_from_offer_edited.png | e3567b7b2a17f248d8cc82d8cb52d51c342afc7dc04e0b640cc760fdc0aeb8bb |
| public/images/product/tilbud/source/exported_tilbud_A4.png | 0e47a5edda4d74db87855a4f6917f6e3158d52d8c259a551da71b6b0116ceee9 |
| public/images/product/tilbud/source/exported_tilbud_A5.png | 4681a8aa8b485fd066dc943c6636d66717478f57e5a645a6b7596d8b4c847f53 |
| public/images/product/tilbud/source/invoice_from_contract.png | e7c3e017c129eea93e17f10968fae46a6cb8d5ea0ab4ecdaeb1985dd6e925dac |
| public/images/product/tilbud/source/new_offer_form.png | ce29f84d48fcbdfe5c81c245bfcff7c2482d517be172d8b8cb7f35815145c2db |
| public/images/product/tilbud/source/offer_document_preview_in_documents_menu.png | 7dc9733cbec13015482e33423f59bc1197a644f33dd92761696c72ed01fba0fb |
| public/images/product/tilbud/source/tilbud_to_contract.png | ec097b8f9b9b90ff854c4bcee195a7e3baa4e069e2708d4e5f89cf01395574d5 |
| public/images/product/tilbud/source/tilbud_to_invoice.png | 988cbb277437e9a50892ec79258e9e3d9bdc77ea6aadd52951a813871ebd3e1c |
| public/images/product/timeliste/optimized/jobbleder-blog-timelist-example-dd471883399a.webp | dd471883399a0935356bb5d49490d972dd099e3fadd7c02b44752a61ccf73ed0 |
| public/images/product/timeliste/optimized/jobbleder-home-timelist-1ed52e78b8c6.webp | 1ed52e78b8c636e7a7d6ad65c6fe7f3156fbcdbc89663013991988a1c678f023 |
| public/images/product/timeliste/optimized/jobbleder-home-timelist-mobile-208a0fd31c80.webp | 208a0fd31c801ddd1538cfdc0f6c81b3204b5f79de3c0d94c7ee5f8e670c9d80 |
| public/images/product/timeliste/optimized/jobbleder-home-workflow-0ee4dab45f71.webp | 0ee4dab45f718b3deac5b5af9c85531d8e175dd8e3978bc20d7fef0fe881e064 |
| public/images/product/timeliste/optimized/jobbleder-home-workflow-mobile-4743a1295445.webp | 4743a12954451fc73b2f91d9fddb2e3f10ce5d25ade2c533b644a6c85f1e51ef |
| public/images/product/timeliste/optimized/jobbleder-timelist-form-0ef832050c88.webp | 0ef832050c88dbd30510c2ea2f614d92c9376402bafcf4fd27403830dcda72d9 |
| public/images/product/timeliste/optimized/jobbleder-timelist-form-mobile-683400a49c39.webp | 683400a49c39c61894677318e5921dca8dc133938bfc011afb1ef9000fa7b471 |
| public/images/product/timeliste/optimized/jobbleder-timelist-hero-6426b7a8e7d6.webp | 6426b7a8e7d64004b2f279a8dd14ddf9fd2f91e0ec27de4d52bf3543964b2e2a |
| public/images/product/timeliste/optimized/jobbleder-timelist-hero-mobile-b1225eb33266.webp | b1225eb332660c8b2c70d556efecdca99387f5bada94963f2be82904d326ca70 |
| public/images/product/timeliste/optimized/jobbleder-timelist-invoice-form-8831711a4a0c.webp | 8831711a4a0c5e10f8397f333c26e8b1d9ea33d08513c26847b434368f8e9bab |
| public/images/product/timeliste/optimized/jobbleder-timelist-invoice-form-mobile-68ad22496f40.webp | 68ad22496f409c38bca7cdac17aa2da82a482146bd4ddae147e267d9a7e59f19 |
| public/images/product/timeliste/optimized/jobbleder-timelist-invoice-pdf-f5e18354a415.webp | f5e18354a415ad756a2fb02d7de64e1db932612524bcadbfafa94d88b8113e96 |
| public/images/product/timeliste/optimized/jobbleder-timelist-registrations-b7636e83c465.webp | b7636e83c4651e389451a135c817358bede58df368074c66cf3e2183df3a82f9 |
| public/images/product/timeliste/optimized/jobbleder-timelist-registrations-mobile-1c7e61037ffa.webp | 1c7e61037ffa44ce672d9654af27c480a6b9666e82d3716e40c319b929485447 |
| public/images/product/timeliste/optimized/jobbleder-timelist-timelist-pdf-2ac9500c19b9.webp | 2ac9500c19b9226564f4de47b989b1ff000b40896d79b782c59d3b8fe6e07af4 |
| public/images/product/timeliste/optimized/jobbleder-weekly-example-652329574a5f.webp | 652329574a5fc379eed748a18bb6234959d6be17087713c5144cd90d7927a688 |
| public/images/product/timeliste/source/client_card_add_timelist_by_client_name_.png | 92176e802325d59753bf1015c2b08159985a34369a46ac72a5825ba525ff71e6 |
| public/images/product/timeliste/source/documents_menu_preview_timelist_document.png | 202cb06dd4da60b6210ad0e0470558636a9faf67dcced1a416ed864a7feb2198 |
| public/images/product/timeliste/source/documents_menu_preview_timelist_with_extra_km.png | 24f63e4db89adeec73c2a17ff7e61cd9fec94c99acdbc248cad0e5ec0fae275e |
| public/images/product/timeliste/source/exported_invoice_4_different_entries.png | 6676a1833756d5acd3dbceed56d9eebe440c44d23ba824e490a5bb0eb5dad713 |
| public/images/product/timeliste/source/exported_timelist_4_different_entries.png | 8fdf63a6374a552838a362a3349e1ce196c60b51ca12c7e7b0cd24f3c9da31c3 |
| public/images/product/timeliste/source/exported_timelist_with_1_entry.png | e32ccf009e138484050d0d412c925d423d78372f14ddfa7966aa0a7b6aa237e8 |
| public/images/product/timeliste/source/exported_timelist_with_3_entires.png | 67a7b30295bdecb8a04e91ce7af9501b7f9a508df6d4f564acc0db3546237847 |
| public/images/product/timeliste/source/exported_timelist_with_extra_km.png | 5da4dae51ec98f0c9e3d07cbed520a9354bab814e325008cec342bbf5afa9672 |
| public/images/product/timeliste/source/new_invoice_form_4_different_entries.png | e4946dba25eadc67d4c360481d84173206cba38d48aa381e8f5b8803dee863ab |
| public/images/product/timeliste/source/new_timelist_form_4_different_entries.png | 23076580e61dd8ca70d66300cef1a581a4b56a27c5a4dff5b897a874426a9cdc |
| public/images/product/timeliste/source/new_timelist_wizard_add_client.png | 70260c5984ccc61547a525731689746d6330b029d9a9c85f8c75a2f3af7d5310 |
| public/images/product/timeliste/source/new_timelist_wizard_with_3_entries_imported_from_work_entires_panel.png | 44edf8119b0ae360a4c905fe469adc0d86a8e504f02aa30daa3d3db4c6b7f91d |
| public/images/product/timeliste/source/new_timelist_wizard.png | 73f1ce6465f149fd97c3490488dd40e259aea0c04b89ea2c0171f35df9351ec2 |
| public/images/product/timeliste/source/one_click_invoice_from_timelist.png | 80f735dacf0b36ecbafd8e0e788e594cd2f2772724bcec4dd488b76ee5a07881 |
| public/images/product/timeliste/source/project_card_timelist_count_by_name.png | 652087eb2bde875870a7ccd848486679cf22c975f77a1cfb5a0ac779f90a022b |
| public/images/product/timeliste/source/registration_extra_km_save_mobile.png | cdb59170b0b2300ff94da3a1306a49dedf8a8080c760c581382ed71108c1d80d |
| public/images/product/timeliste/source/registration_form_mobile.png | 8605949792a0ce489755275df25a12cfe1d7308a4a7c9d5d8f29625172b2941d |
| public/images/product/timeliste/source/registrations_saved_mobile.png | d6e82dc63557b779568810c3127ffaa84a2fde53ebe8ec03a25eadbec3bd1cdc |
| public/images/product/timeliste/source/registrations_selected_import_mobile.png | 18ce2ffb8c60d484f20cdf744791baf6daa616c68bf8e2d4ce3196ea8f510b2d |
| public/images/product/timeliste/source/suggestions_of_work_description.png | 26e6d2a97e9e83edcfe6aa5c152007c018c1c646f181a08d236a05f4f527b1de |
| public/images/product/timeliste/source/timelist_4_different_entries_in_documents_menu.png | 6ccd2040907ceda33e904ffc7583a1acb7ea2e9f4d7b85076c83e167f49083a2 |
| public/images/product/timeliste/source/timelist_import_result_mobile_01.png | 7ee87cef140b19271d91ef25dc8d766cd6e5245baadef06bee6fd4d4c7f1bcc1 |
| public/images/product/timeliste/source/timelist_import_result_mobile_02.png | e66bd91a2a658a4527cbc9007d683ac0165f49e36e8396030125f6181e8e7b66 |
| public/images/product/timeliste/source/timelist_invoice_extra_mobile.png | 3100a152207c3982a7c1049f9f7e875376cd90a1432b55f409b08d52da5009b9 |
| public/images/product/timeliste/source/timelist_invoice_regular_mobile.png | 062409965a9944bf9557a8562126332642b7a01051ba42c839aecc1d6bf6842d |
| public/images/product/timeliste/source/timelist_invoice_summary_mobile.png | 95ddb0a045840726b7e2f211dcd06bcb4a4c45bbb6b565aa16af349ffa8a5535 |
| public/images/product/timeliste/source/timelist_settings_add_km_row.png | 30016e1cf1342f0de5f29e383e2fcb7df098becdd163b04e4a6d66767ae3ebb6 |
| public/images/product/timeliste/source/work_entries_add_new_position_mark_as_extra.png | ee3408d45ff48b4823aef69394f1cf3e93a2d351927949ff0c3fea9fd453cfc1 |
| public/images/product/timeliste/source/work_entries_add_new_position.png | 646889013f9f0d072dc67bae699dd24fa2fcfa24e95724a15842f384928ce8d6 |
| public/images/product/timeliste/source/work_entries_panel_with_2_entries_marked.png | b5fd3614ebb335599adf0b46bdac874b55a75109fc8064266305f918dc5568aa |
| public/images/product/timeliste/source/work_entries_panel_with_2_entries.png | c8fc31defb3e25c8edc5a9ee366d1a6f5630cd91db676bcb182d7bbee216cba3 |
| public/images/product/timeliste/source/work_entries_panel.png | e4e465bdeadb9652ad7230bab35a2a1a350497cfbbdf7947a90f75861a78f13a |
| public/images/product/timeliste/source/work_entries_with_km_value.png | 48589bde733a60301042ae7b49df0aaead3a50ccf2f960ad791af056e25ad10a |
| public/logo_jobbleder.png | 5bc5af08dd7de8535a63802bdb814311106681b83a1e5c2d8be6205caece6e94 |
| public/logo.png | bec88ccaa759690aa3e060b7f820b2e77b0d8392608fa6c0848457c77bb47c7e |
| README.md | 73db0436a24cd2d00e2cc1b734c0be7d679c0ee5be7f0dcbb9b97a4b16491300 |
| scripts/fixtures/contract-visual-baseline.json | db8eae1d16a9e81011493903f3078af2e469d3e4b958a956c837f9e54167321a |
| scripts/optimize-invoice-media.mjs | 2ad8c7ab8430302a0c3004cc625ccc5d54e2e65fd88189179788839c013bf1a7 |
| scripts/prepare-contract-media.mjs | 221c785ecac866c4c9e011742f7ff1270c3ebba23e14a779bd266ba7b88f32bc |
| scripts/prepare-home-media.mjs | 385a4b5205fa888b19ce1cbda2b6461a84961c1ffde8ebea537f682517ab90a4 |
| scripts/prepare-instruction-media.mjs | 0028d0a407f344d7b2422a20ce9883b7863ac0ed404fef43290b8190db7b91d7 |
| scripts/prepare-instruction-mobile-media.mjs | baedb7c5f63dc3972468240810057cd1450f0d1ebcf668c938c6568836b2e3cc |
| scripts/prepare-offer-media.mjs | 84bec19943b43fd6d3c999c5065d1b88b224dbc0d87587df9ee274ce55a5d3d8 |
| scripts/prepare-timelist-media.mjs | 3cc2a5b41f6310e8d4b99f2351061bd124596338df5eb840ebeea512538588cd |
| scripts/review-contract-pages.mjs | 111f110f23683966d300e7ddfec6ab8630f1ec1b567495a4d177e7b638985036 |
| scripts/verify-contract-visuals.mjs | 983e3d26cacb92a710d8b672fb109a234a546ae42ae7f1ee27c1c0f4e5ad4615 |
| te pages and add mobile registration showcasegit commit -m feat improve timeliste pages and add mobile registration showcase | 1e71691515228a51255ad1e3ef67a15ae1f51d78b38817dcbdfa680414b07eed |
| tsconfig.json | be18523b23b78b6e1a876ddd107d330f0168bddf09d751b57e0b5edce69c66f3 |

### Temporary diagnostic purpose and disposition

`collect.cjs` was an audit-only, unauthenticated read-only collector: it fetched the 13 production probes and 12 official registry sources, saved returned HTML, extracted main text/metadata/links/JSON-LD, fetched the production sitemap, and parsed existing local build HTML. It wrote only within `.reg-audit-tmp`. `extra.cjs`/`crossref.cjs` collected supplementary public routes and cross-references. `findings.cjs`/`report.cjs` assembled findings and the interrupted draft. Their source was inspected during recovery. They did not edit runtime files or authenticate to Jobbleder App.

Required results are preserved here: actual URLs/times/statuses/digests, statutory passages, target/source comparisons, exact R04 text/links, source limitations, findings, and the original 517-file inventory. Raw HTML/JSON and draft scripts are temporary, not extra authorized persistent artifacts. All exclusively audit-created files listed below are removed after report generation; no pre-existing file is selected for cleanup.

| Audit-only temporary artifact | SHA-256 before cleanup |
| --- | --- |
| .reg-audit-tmp/ADD-01.html | 363e8dc4a3841d16dfdbd92fe5e4f265f98e54c4f49e528fd1eadcac6196c5c6 |
| .reg-audit-tmp/ADD-01.json | 35db3140eed75537eba249b12847f6a908f0461d7c4eec5a05d723c274a4c299 |
| .reg-audit-tmp/ADD-02.html | eabfc82f94f5a3de796a10076535be4b01bca30953e0731a046e2cfad0460f59 |
| .reg-audit-tmp/ADD-02.json | 23b782be6c807d21c30902bf3520c348c03c637703c28ae963570ef4808141e8 |
| .reg-audit-tmp/ADD-03.html | abc183c0b4bd112831a77d03445a4e1c1fa3780551d4750049c2ef7c55505023 |
| .reg-audit-tmp/ADD-03.json | 1c3ebc387f6359889b2797f95e7fe1f7dd0eb6c8a4cbf3e5e3bfaa7d5bdbd644 |
| .reg-audit-tmp/ADD-04.html | a0535216125698bb8f63becf4d275d67c4f367317278c47f020ef9feeb1fb9e5 |
| .reg-audit-tmp/ADD-04.json | 971d2098884823dc3bc756f06c7e9c52a204f8bdb7c0aab5dd7ff7a481155f30 |
| .reg-audit-tmp/ADD-05.html | 2b9760256be15ddb856a6ca9add9b4e7dfdb452fa2c2b5b019b3e441e137a236 |
| .reg-audit-tmp/ADD-05.json | f0a31c626bc314fbc66821085675d6b84a0b09a5ac5737bf1157247beb5f5e1e |
| .reg-audit-tmp/ADD-06.html | 9a6d8c7dff6f70456b4b4450eb8a0cb8b87dd4e3d3f1cc8cbed18360a018928e |
| .reg-audit-tmp/ADD-06.json | 29d7a5f4fa413302ec75974dcc036a8ba3e1b6896ea02194e338e9846f461cba |
| .reg-audit-tmp/ADD-07.html | d033e0b2aa7e5fc19d56b8bb626ea8484ea35c38b83c941b126612fa1bd9137f |
| .reg-audit-tmp/ADD-07.json | 3b9b7c88e97e4857e4766cc04b8a26ba3e979c288ee34c1d1294b66d982c9e6a |
| .reg-audit-tmp/ADD-08.html | 455b96e19af131612e1b3072d6e274be57e128d61356c3a6520e0c4f0fd9bbcf |
| .reg-audit-tmp/ADD-08.json | cc37663f69cbc314e744f56ab09e1c95e40b27336c6f29c6f3a32b9f9cdcb222 |
| .reg-audit-tmp/ADD-09.html | f5b359353d627d8f78e56f1f7ef7bcd3c44c8dabcac3bfd01cc94c381edb094d |
| .reg-audit-tmp/ADD-09.json | 6036f2dc02d9ca8cfeae9f828ab4d1064616cb953a288f535141b360c3200b7d |
| .reg-audit-tmp/ADD-10.html | 9d2590e048be1fe15c419dc605aac03a54df3907d6326431273a8b7ac030f4a2 |
| .reg-audit-tmp/ADD-10.json | 772fbab41b4353c68e806559c6bc3aea5cf7d5ba7d3c339321148bfe2f254976 |
| .reg-audit-tmp/ADD-11.html | b0e3d45484cdd15ae235ed7b4614c667e7d6ea57991c8e1649003be0a557ba67 |
| .reg-audit-tmp/ADD-11.json | b62ac3f35f3d3bc611f1f2a8b805a06c66646157f080dcd36f859f818461c3ef |
| .reg-audit-tmp/ADD-12.html | 86015afd2e92f5c3bbbcb9035cd5514df76f182ead41776955f7171c9d29f05d |
| .reg-audit-tmp/ADD-12.json | a3bd9e95b636b5c445fc88eedc3266223b1424bf5a0ed580d676423646b7970f |
| .reg-audit-tmp/ADD-13.html | 76edb946b5c0bc2e26a4e9709f0b5aa8167118c95b121fe2ded6820cbeb1e2ac |
| .reg-audit-tmp/ADD-13.json | a4332c82696f4cbbfd4f2cadd84c5b27e8a36ec186315bab5c6c742850e2ee5c |
| .reg-audit-tmp/ADD-14.html | 563425bdbd8019d07fade7a6b08f35843676a5b4053f62435f6e11b4a77d33fa |
| .reg-audit-tmp/ADD-14.json | 4256243efc2ac429b2e4c377c7ee863e5d4fe64e80b0f38b8507302b262f8e37 |
| .reg-audit-tmp/ADD-15.html | 8e97f3e0fd41c72fd1e4922fb4a63e115ee0b229e74f1ee216c4a3bae179de80 |
| .reg-audit-tmp/ADD-15.json | 95a66945f7dac6e7f31043d94c857924900db91f5c803476efcebaaa2a8cd869 |
| .reg-audit-tmp/ADD-16.html | 38f44c0aa77a2ad608305ab0130119ddf6510d663d4fab1b2c7f1e0817299760 |
| .reg-audit-tmp/ADD-16.json | 2378c5fb4df879f0a6b3a6543c2e015513509a132c6a1e20a109153f654bf0d2 |
| .reg-audit-tmp/ADD-17.html | f213f813b06528e977306eb562c565cdbd83e81234bac39c9e01e360d4d6dc74 |
| .reg-audit-tmp/ADD-17.json | d8cdcd7a859bf12812fc49d50508a7df124087c4196e7d08a54da39a22e74217 |
| .reg-audit-tmp/ADD-18.html | 0bd783af19d8c464feae3524b5556a3d60c4191c288cf4f06a8557a1f7bcee97 |
| .reg-audit-tmp/ADD-18.json | 5908cc88c91cfa2151b1bf9beb17f15a356eafee2468e1eb8753741f927812ee |
| .reg-audit-tmp/ADD-19.html | cc8208d6380cc5a770ff31cbac70f386accd29dfeeaf30d6bcb9037edccefdbf |
| .reg-audit-tmp/ADD-19.json | b2e8b3224d273b8407a3904c94add019cf224ada7c1a03338498af00c67f9d75 |
| .reg-audit-tmp/ADD-20.html | fe87236553007bade4c6d0062f6b50803438fab9e43dcbd3708c9195c63813d0 |
| .reg-audit-tmp/ADD-20.json | 709b94ccb86a3e552113ab09a24372a086c94e1056253a37b4e0da2535e23842 |
| .reg-audit-tmp/ADD-21.html | 8c69c261fbd8049d84348246f85247dd145c166676f81d1c9f77081417e16bcd |
| .reg-audit-tmp/ADD-21.json | 46df8c051a859f98536a6e26cdd4c2a9fbe8f52ecdd24a6d6fe6eb86f5ab076e |
| .reg-audit-tmp/ADD-22.html | 7ae78302deee6b36d2991da474930e3b6d415c5fdb52015d318ace0eb72985f7 |
| .reg-audit-tmp/ADD-22.json | af1e58fb91eff6685882da9d764e8d6afb37067db8dbc33c5e248571df672351 |
| .reg-audit-tmp/ADD-23.html | 5bb0b4f536d8e23fa2d990a3bb9566f39521a35072f766e254e906d90d0fde04 |
| .reg-audit-tmp/ADD-23.json | ddd7f032a81c295a46cf2dcbe2e91fc4258d9cb30a5202f999ed0389d585e17a |
| .reg-audit-tmp/ADD-24.html | d23faa68b3cdd0b4445f9162a1b7dc5f70cd72f04afb239e7aeef43970bbf816 |
| .reg-audit-tmp/ADD-24.json | e7fdd0a46c2b6475d6e159453725163b022946a50b39ef601d15af1df275bdee |
| .reg-audit-tmp/ADD-25.html | a7e3bb2c75b9054aa617585534114a4a320e388142745558c7792b47ddac9636 |
| .reg-audit-tmp/ADD-25.json | b574776adbaee2c370f11a3aeb0a4677e342b53f9920a51da51c047de298953c |
| .reg-audit-tmp/ADD-26.html | 859e0081d8f2a378aa13313bd2449bba7033f0da9f29f4dd2662f9ba19c8b892 |
| .reg-audit-tmp/ADD-26.json | 04d43e722a5c05573c33bbbc13a37f5b90686ad47965ad2d3ead9c006e82859f |
| .reg-audit-tmp/ADD-27.html | d79b33cfcfe035ef50fb7949895bbf530772608355b805c9931c4d52be8f6409 |
| .reg-audit-tmp/ADD-27.json | bc2d78783cf2d244cb6b1af3d49dd624762a0f9b12975f4129985b55d23c525f |
| .reg-audit-tmp/ADD-28.html | d598e2d88927b0788f2e632c0b87a53fce47775886b53dd53f2f43ade303c998 |
| .reg-audit-tmp/ADD-28.json | d75af1444a8db61d9375d3bf7e46ea50f6d0b033febaed5d47d827d8e4535249 |
| .reg-audit-tmp/ADD-29.html | 8c5fc5bbd17a6504d7c29cd05f08550872485ff14c64d001ad9beb93d4a4b78a |
| .reg-audit-tmp/ADD-29.json | 5f667dcdf349e2d856e731eb9f281903636bed9493d9d12b7e2d26ed096a1fb2 |
| .reg-audit-tmp/ADD-30.html | 42a13305d6269c38838ad43631c8604f636c4e4511f9b83ca56d68799163b570 |
| .reg-audit-tmp/ADD-30.json | 3b7caa424dbde1dd593317ae0eed2e7d440831fe6db697407caaf913dcec95fa |
| .reg-audit-tmp/ADD-31.html | 3ed918f14f816c59179cb55f2bd686fffd9e1f9e7221c0439f501e336d5ab0a9 |
| .reg-audit-tmp/ADD-31.json | d3a2a18923a88eadad21441a597383f03e88aae0823b1e5d3041cce76c144615 |
| .reg-audit-tmp/ADD-32.html | f66b439d784b61fbc9b6efef232ed64fee56b1b32543efa89b4b367d5a104ca5 |
| .reg-audit-tmp/ADD-32.json | 2ed5abf19b5d4e628eea3bdafe1811348118af8345998877c9a13583b4114e8d |
| .reg-audit-tmp/ADD-33.html | 8f063742df56be292dc53338e9e85d98f2333926d00a2f911cd6993923468e2e |
| .reg-audit-tmp/ADD-33.json | da697884988a9e5275b1223cf4b4e64c4cbf841303d4d0662567989cb85c439c |
| .reg-audit-tmp/ADD-34.html | b0e1543d4add4601f8f2df1ca4265b9e8214419280d76198b7edbc3a014774da |
| .reg-audit-tmp/ADD-34.json | f0cf61a1a00a49655da9500e9e94147ed4678797af92aae445ff12c9d881d71b |
| .reg-audit-tmp/ADD-35.html | b0aba384c3de5bd2fd7c75dc8084d5b90365bb0581bbf217293ec1d888e811d3 |
| .reg-audit-tmp/ADD-35.json | 9e80e64eef29775249467d240575337b37c09b828d4fc8dee00e251f93238c8b |
| .reg-audit-tmp/AUD-01.html | c7151e650259b0077977a36f56eb74e068e70f716cefc78e966883a1c4473bfc |
| .reg-audit-tmp/AUD-01.json | 0ce6e5b95d02ae764d74550331d5267033b7f5e9b54d4024e1a5d6ab188458fd |
| .reg-audit-tmp/AUD-02.html | 0e7fe6edbc8b541aa0bb23d507cb9ced3ff096e2fbc3cf0083066d54d6a9b833 |
| .reg-audit-tmp/AUD-02.json | b9e2a636bc731261f031325c6ef785f238b94fcf49dab9e7f4ee23f4cca9efd4 |
| .reg-audit-tmp/AUD-03.html | f8ee6d4f1998586799929a0dd582ccc14f11bdb6e4a34468b12d61f25285113f |
| .reg-audit-tmp/AUD-03.json | 580aaef0833712fc60588f70993e2778590cd0d4f85e43f4d186dc47872ae669 |
| .reg-audit-tmp/AUD-04.html | c71bc33e62ffb7697c39b3c9c30679cdb747f2c6e283900b8618dd2ede0eebf4 |
| .reg-audit-tmp/AUD-04.json | 9af98731a4b2df06a6e8bbddc1b78dadd5e46eb004daee5ebf41c3bca0da35d8 |
| .reg-audit-tmp/AUD-05.html | 0811e7ca0f69be5814beccf907ef730ccd817fa84963c9e8ec247d16715c6f34 |
| .reg-audit-tmp/AUD-05.json | 01acbb78a33c4aa8db5a9c3dcee96cf46e7ac389c5fbc4033af733cbb291614e |
| .reg-audit-tmp/AUD-06.html | ed170cdff350745127bea85071fbfade638c65b2c11b476dd8c35459bad9a5bb |
| .reg-audit-tmp/AUD-06.json | 37d5fb7c3495cf983b3698bf756b4605388bcafac9a61d512d696a4e70ae3726 |
| .reg-audit-tmp/AUD-07.html | 0abf57771c983c55740d71659237ac9c94f2e50f22cd955e70e18b2db45ddb72 |
| .reg-audit-tmp/AUD-07.json | fc60c889e7172503f83050f73e3f3dc1dd510440fcb77086b8eefc43aa891efd |
| .reg-audit-tmp/AUD-08.html | ea66f7547d05eabccd1ba964510e85daacff02f577d475eb0e7944abd82eeb9d |
| .reg-audit-tmp/AUD-08.json | 5aa3bcd1a83071bfeac01439fe78c6ae6938c8a5b552ae360c05915363f57b35 |
| .reg-audit-tmp/AUD-09.html | f0b1a507a8ef24cd16f2ab34d743954144a6d7ff188ea83c80c56927ae965c0f |
| .reg-audit-tmp/AUD-09.json | 96904009d2646c9f367ecc36060fe63aaf70a2f633fdab6501755c1eed6f69cc |
| .reg-audit-tmp/AUD-10.html | b92d5ed3fce9bf999f27171d2b0533363ac57e67c16f6f077acc7e32a73975ae |
| .reg-audit-tmp/AUD-10.json | 1475749205b12febe81a302888aba0029b51f9ed0608a7a4314651aacde23ef7 |
| .reg-audit-tmp/AUD-11.html | cbb579a9bd5cd4b076fe7710cbf61da287bb523b84249631417d1113f1562913 |
| .reg-audit-tmp/AUD-11.json | 911a9a58969f424c5a4a424bc8399c15e072ddde27d0108c4ef978f92f5abac4 |
| .reg-audit-tmp/AUD-12.html | 6b28f7d35ee387e71f6156c2cd656c678dd57967a121bf078ca2bce8ecd595bf |
| .reg-audit-tmp/AUD-12.json | b8f5d58d657726e2c13e427da30180dc075a64d70c9eb9c95fcee68d91a5fb55 |
| .reg-audit-tmp/AUD-13.html | b1de06f1c86fe14f6ad079c29cf7c13e160cebd6cd18fa059d2d21a5c884c58c |
| .reg-audit-tmp/AUD-13.json | dc152dfa7b630c9e60263e76e44f3458d2049809da82b3c7476814e176db6a60 |
| .reg-audit-tmp/collect.cjs | 39c6408e5b1850eb0a048e1b32bdfe459d6b3a461b253921196b808596436563 |
| .reg-audit-tmp/crossref.cjs | 032470576b2174b627cc43c739fc32d4063f2bf7a7a92b654feeafdf256b3d55 |
| .reg-audit-tmp/entry.json | 8fb241963cfbc896e479a7a807d1910d08446a24289ecbf1c6090441481edca0 |
| .reg-audit-tmp/extra-summary.json | 14b5eef286166eb0de4260386863d0eebc0e59d9a866e0d0ae06c6c7cb8dba12 |
| .reg-audit-tmp/extra.cjs | 66a246d81ad6074aed86259e05870229949f3bd3a5313239ead5c28a36a0e127 |
| .reg-audit-tmp/finalize.cjs | 9719225201ef4d04ec5a995d6d3abb6ef8d93839bb61fe21d9660d5b38986a9f |
| .reg-audit-tmp/findings.cjs | ce8ae7cdc3f60784b2f1a32768a0f304bd5f5e348b21945067170166c9c8fda3 |
| .reg-audit-tmp/findings.json | 28cbb8fea3898a18aeb81b01c8bf486f3b8d8923a223ea4829cc2b055cebda98 |
| .reg-audit-tmp/LEG-001.html | 8d7a2dd51866fd4f4d443f6d9caa11056cc599fef43c7fd7e909d3360bb5b89b |
| .reg-audit-tmp/LEG-001.json | 36d62fc13640be5778887967603f4af524a3e732f2e6b525826c6c561051ff83 |
| .reg-audit-tmp/LEG-002.html | 216a967b10383c958e370cf84104542a327ea1488e8bbf3fae890cc063741444 |
| .reg-audit-tmp/LEG-002.json | 2e5dcf8aabde754d523819509f4739c06c631b2ba3c91d173396988dc5432737 |
| .reg-audit-tmp/LEG-003.html | eec2340907b58f56fd0fac9a0f13b00cbfdc0573b70437be7e7b0dafeb4a45a6 |
| .reg-audit-tmp/LEG-003.json | 059cd9cfa218f7bb40d948e2bc43b29490fcd2adc3f71a03d4f1827124363fee |
| .reg-audit-tmp/LEG-004.html | 21c1d88379e348d8772a9844886e64a744359b8ad79788d4a8647e15746bb38d |
| .reg-audit-tmp/LEG-004.json | f243dd6c718c04d98cd7f37a15f933cf7b75dcd03d6fd330d15091306d89983b |
| .reg-audit-tmp/LEG-005.html | 6cbed267cff9de420c86e30c9baef00ad9b00522a98eee87606a5f0619158c29 |
| .reg-audit-tmp/LEG-005.json | 96d5c8e21ed05b20b4507ef67dcd4d75687cda6bbe0d1e36e95411d1cf056941 |
| .reg-audit-tmp/LEG-006.html | 1139d50ce5cea6c467582bd37f9c05f4f0cffe4c95cd4351165b23d7885edde6 |
| .reg-audit-tmp/LEG-006.json | 5bfef42edfe372d2d0037983aecc6fd9e4dfa7601e9b8258e77063593377d150 |
| .reg-audit-tmp/LEG-007.html | 37e31a5352f559d0e9031bf36ccffc0b2796eec43c4e886004be3c1ae9feaa50 |
| .reg-audit-tmp/LEG-007.json | 5936c2ee87059a598ac16eeede5c81f0c24778d0c35a2ed0d61fa7d0d0b20278 |
| .reg-audit-tmp/LOCAL-01.json | ae434bac4b0795a9403470c7af1434bfe77ae9fb621a15e17c740d9b668ec1d8 |
| .reg-audit-tmp/LOCAL-02.json | 743790c902c7a6a9b4898e1cd254c0a2d0e47faf59116db4aa413c0abe1679fc |
| .reg-audit-tmp/LOCAL-03.json | 3c668f9516d154d4caa435434e672e92eff59329451a68efb64690847de70440 |
| .reg-audit-tmp/LOCAL-04.json | 3c2f23fd65f7dd7c504fec0cdbbde17e7f6645e267dea63661b7ca50b35a07ed |
| .reg-audit-tmp/LOCAL-05.json | 3375159bceb648d592f3fc543cac51b10a7f8ea8bf8eacb62c8342ca30e84c0e |
| .reg-audit-tmp/LOCAL-06.json | 1b7557c1a2ab1d9216e339157b23af52a15c8c5424ccb5c623f3e3d70f4c82cd |
| .reg-audit-tmp/LOCAL-07.json | 16eb81c00005b10d7fa57f0c470c854ddf2b019bc6f8335dd8a01c67954389f3 |
| .reg-audit-tmp/LOCAL-08.json | 2746ce956160ead3b03386f4534f82099add26c796b65e72818be554fb9a11c2 |
| .reg-audit-tmp/LOCAL-09.json | ba929d5823ad2559d49224afd491342868016209a031e8338e1d5274afa5ba37 |
| .reg-audit-tmp/LOCAL-10.json | 48f2d109a41ad21d9ebcf33521e5ab73c4782fa3475bd2d6343fff298a0f0dcc |
| .reg-audit-tmp/LOCAL-11.json | 819f52245542ce17848e3221a6fa80dba605a7ad831a4b2edd3f2b3ddb70c6ab |
| .reg-audit-tmp/LOCAL-12.json | d3423e16bc2c9cd04879238fa6f18289cfacf3b7187c67dd0f3371b2be4f3178 |
| .reg-audit-tmp/LOCAL-13.json | 593b71bd6cc404afe78e982b0a3c26d0904124ea3573b52645de85b0277f1f59 |
| .reg-audit-tmp/models.json | a2809e62f4b3020da3a47f589aa53004ec94622ca705c6c77b6229a5c8200b0d |
| .reg-audit-tmp/production-sitemap.xml | cfab08112f3da44dd3998c0d1119d80217f4737638e2b4f5ffb133c88486294d |
| .reg-audit-tmp/REF-001.html | 011fc9a39a2cc0fc5396c80609c55e5cf6ac12b414b37c1f9fe4f9fdf3b478c3 |
| .reg-audit-tmp/REF-001.json | 5e28b0a0e12b988d12e11a29806f5d943352183d420ef947d33ee702299d8cc3 |
| .reg-audit-tmp/REF-002.html | d0edad4ed62fa35a86dee9fb86994b520960d46f0bfc3060cf16fb12044b2c56 |
| .reg-audit-tmp/REF-002.json | 56b8de594d3206b183318c795a42eb71f5ca2804ac3470950df778f7f1f13895 |
| .reg-audit-tmp/REF-002B.html | 5ea87c299f9238c186c9cf3d96136403f17a04cca9bfd5353401edcf57a51242 |
| .reg-audit-tmp/REF-002B.json | 153ba8c7f9f0b789d73c0e38f3c65cd6ed209878ead231b2813f07ace52e6e99 |
| .reg-audit-tmp/REF-002C.html | 6cd24061e1ab7388958f19516f3ccd316d2fc6e6bcfbb21893c3e16afd3cd167 |
| .reg-audit-tmp/REF-002C.json | dbe9b048c446be80dbd43847be3f48c142b93854c11b1b96caa2dca3e116e1e4 |
| .reg-audit-tmp/REF-003.html | 671f66e46ac5991dfde737397a8e29c447e97d5736cf2ba2b28b448549f6e0b5 |
| .reg-audit-tmp/REF-003.json | cae578f75874de1ffaba84d9ad51186f72859a02d58e8a4a60d74d4c0f62cf9b |
| .reg-audit-tmp/report-draft.json | 8ce6ce0c691d20df5ca39749c45c77a1cbf5085819a83ee5d3ea225fda35ae7f |
| .reg-audit-tmp/report.cjs | 932230ab5056c1cc2117fbb294a572de0f9af6ff819009dc316d2885c73c10e7 |
| .reg-audit-tmp/summary.json | 88844981b0b7430f232093cdc94170dd0dbb275d0211f199ed8c59596d9481b6 |
| .reg-audit-tmp/TECH-001.html | c225721efdac30f2cbf3fcb12ff18cc736ebd9c60bce2747d8f2a23ee4ac6030 |
| .reg-audit-tmp/TECH-001.json | 89a37f3d2a376a298fc9e54b94a96c7bce094bcaccea2cb72e61d506c1d40efb |
| .reg-audit-tmp/TECH-002.html | ac0bd4f9c3fd69c9e140e412411fab05fa851c49c0787e574625ee6a4f22940c |
| .reg-audit-tmp/TECH-002.json | 3d587d6fab33f0ba218e919edc9ed046b3828e1108a42f8b01872dd35850fa73 |
| .reg-audit-tmp/TECH-003.html | eed701498fc5e38139472786a320a65f998652632f1277ccd9420d4a1c62836f |
| .reg-audit-tmp/TECH-003.json | ef59b64bde6a89fea5c374ea7909ef09d9d0fef0cc99a65d6d7b66ec0a449ad0 |
| .reg-audit-tmp/TECH-004.html | 379a4682ebd3480cf5760088814ff0228cde5067541dcd7421ac0ea7160bc8bd |
| .reg-audit-tmp/TECH-004.json | bdd0a4b16d70485ac96274aa253ae28ac0040105a2a8d5e8013a6725324b18a5 |
| .reg-audit-tmp/TECH-005.html | e20c95f0b89dc7800a8011c1e6f36858dddccda6a840b29784d1d25a82f54392 |
| .reg-audit-tmp/TECH-005.json | 69bc9281bb349bfaba0382eda1a9cfdf5c25aff9d30604f872ab662abf0a1104 |

Final verification after cleanup re-read the historical inventory preserved in this report and confirmed all 517/517 matches, the unchanged 15-file A02 scope, all 103 unrelated untracked files, and no additional path except this report. All 156 audit-only temporary files and their directory were removed. All 28 finding source/production quotations were reconciled (including the buyer-field renderer’s label/capitalization transformation); all ten R04 texts and A02 production absence were rechecked against retained evidence before cleanup. No build/lint/typecheck was rerun: this is a documentation-only audit, and rebuilding would not validate legal conclusions. `git diff --check` passed; Git emitted only the existing LF→CRLF advisory for the two accepted modified files.

## 22. Final Git status

Branch `main`; HEAD `02d2e2e7459e5e12e540177d36f19a069b4dc601`; Git index empty and unchanged in content. No staging. After audit-only temporary cleanup: **119 status entries = 3 modified + 116 untracked**. The only added path relative to original status is this report.

### Complete original phase-entry status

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

### Complete final status

```text
 M app/blogg/[slug]/page.tsx
 M components/blog/blogProductExample.module.css
 M content/blogPosts.ts
?? components/blog/ProcessDiagram.tsx
?? components/blog/processDiagram.module.css
?? content/ehfA02.ts
?? docs/growth-ehf-06a1e-published-content-regulatory-audit.md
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

The 103 unrelated original untracked files are every original `??` path above except the 12 A02 new-file paths in §21. They are excluded from this task and any automatic staging. The accepted tracked modifications remain unstaged.

## 23. Remaining limitations

- Observations of public production are dated 3 December 2026; recovery/finalization occurred 4 December. Retained response hashes were reconciled with raw HTML before cleanup. This is a point-in-time content audit, not continuous deployment monitoring or a claim of a new 4 December fetch. No unchanged research was repeated merely because the execution was interrupted.
- Full future §1-2 wording and the relevant exclusion cross-references are retrieved. The literal issuing sentence refers to goods; its operational application to service-only low-turnover cases, detailed turnover computation and entity-specific tax classifications require separate clarification before detailed A03/product eligibility advice. These questions do not undermine the current generic exceptions wording, which contains no threshold or detailed eligibility advice.
- LEG-007 registry specificity is administrative practical interpretation. The report distinguishes it from the statutory §10 wording and preserves the alternative-format/exception qualifications.
- No comprehensive transaction-specific legal certification, complete consolidated-law audit, international tax guidance, authenticated App test, provider certification, future pricing/entitlement or launch assurance. No new browser viewport/assistive-technology test. Existing local build evidence is distinguished from fetched production HTML.
- Original raw temporary HTML/JSON and tooling are removed as authorized; the report retains their required results, source links, passages, digests and observations, not an independent permanent archive of external web publications.
- Packages A/B are proposed A01 changes, unimplemented and awaiting owner decision. A02 remains accepted, but RELEASE R05 remains HOLD pending explicit owner release authorization and publication-date reconciliation. Regulatory readiness for consolidation does not lift that release hold.

No required legal source remains inaccessible and no unresolved material legal contradiction was found in the current qualified A01/A02 baseline. The above bounded future-detail questions are deliberately retained rather than converted into unsupported certainty.

## 24. Audit acceptance assessment

**GROWTH.EHF.06A.1E — AUDIT COMPLETE — AWAITING OWNER REVIEW**

**REGULATORY BASELINE — READY FOR CONSOLIDATION**

Acceptance: 12/12 required sources retrieved (0 blocked), plus3 supplementary substantive official sources; RB01–10 verified within stated bounds; 13/13 mandatory targets audited;35 additional public sitemap routes screened; R04 confirmed10/10 text changes and8/8 links; A02 remains404/unpublished and accepted unchanged. Findings17 KEEP /2 UPDATE /0 REMOVE /0 VERIFY /3 ENRICH /6 DEFER; severities0 P0 /2 P1 /5 P2 /21 P3;6 informational TRH candidates.

Original inventory recovered:517/517 phase-entry files preserved; all15 accepted A02 files and all103 unrelated untracked files unchanged. Exactly one persistent new file: `docs/growth-ehf-06a1e-published-content-regulatory-audit.md`. Temporary cleanup and final Git validation are recorded in §§21–22. No implementation or release action is authorized or performed. Stop for owner review.
