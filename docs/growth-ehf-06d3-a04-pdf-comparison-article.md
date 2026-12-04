# GROWTH.EHF.06D.3 — A04 Implementation & Verification

Prepared and finalized 4 December 2026 (Europe/Berlin). Local implementation, under the owner’s Acceptance Criteria Amendment and Usage Limit Recovery instructions.

## 1. Executive summary

**GROWTH.EHF.06D.3 — A04 IMPLEMENTATION COMPLETE — READY FOR OWNER REVIEW**

Implemented `/blogg/ehf-eller-pdf-faktura`, ID22 / EHF-A04. Approved wording/order retained, with one eight-row table, two four-node diagrams, three independent lifecycle notes, four tradesperson examples, eight ordinary FAQs, six public official references and seven approved editorial links. Shared renderer, types, CSS and Article JSON-LD architecture are unchanged.

Applicable gates PASS: fresh substantive regulatory/technical verification; exact editorial comparison; amended schema/URL acceptance; five browser widths; 70 keyboard targets; 28 existing-route comparisons; original records; lint/typecheck/build/diff; protected static PDF; file integrity. Editorial words **1,739**; rendered article words **1,789**. Final content inventory: 22 articles,18 SEO landings,5 categories,5 fixed routes,50 unique sitemap URLs.

The original HOLD, rejected optional-field proposal, owner amendment and reported usage-limit interruption are preserved below, with the original HOLD report retained verbatim. No earlier NOT RUN check has been silently relabeled: all final PASS results have current executed evidence. **RELEASE R05 — HOLD.** No publication, staging, commit, push, deployment or A05.

## 2. Phase scope and authorization

Original authority: attachment GROWTH.EHF.06D.3, `C:\Users\ddlas\.codex\attachments\eaa9190d-b646-4c0a-87f6-db32cb464245\Pasted text.txt`. Resume authority: owner’s Acceptance Criteria Amendment & Resume, followed by recovery attachment `C:\Users\ddlas\.codex\attachments\b4e0ed92-2bc8-48b7-8050-2db90c39ca54\Pasted text.txt`. Only `content/ehfA04.ts` and the import/registration in `content/blogPosts.ts` are authorized runtime changes. This existing report and ten approved screenshots are authorized documentation/evidence.

### HOLD history and owner resolution

The initial attempt stopped on the original requirement “Correct author, publisher, headline and article URL.” Existing Article JSON-LD omitted url/mainEntityOfPage/@id. An optional field/renderer change was proposed but **NOT IMPLEMENTED**. The owner explicitly **rejected** that proposal and superseded only the conflicting acceptance sentence with:

> Correct author, publisher and headline in Article JSON-LD, consistent with the existing shared article schema architecture. Verify the article URL independently through canonical metadata, applicable Open Graph metadata, routing and sitemap integration.

The absence of explicit Article url is now an accepted existing-architecture observation, not A04 failure. No article-specific schema exception, shared type/renderer extension or global SEO change was made. Historical HOLD evidence and original 533-file inventory remain in the verbatim archive following §24. Archived proposed code is historical/rejected, not an implementation instruction.

### Usage-limit recovery reconciliation

The owner reported interruption during final verification. Actual recoverable artifacts were inspected: original/HOLD-resolution inventories, approved-source parse, gate/source responses, baseline/final browser JSON and logs, ten PNGs, implementation and assertion results. Lint/typecheck/build completion records remain in the conversation, including actual exit0 results and build’s 60/60 generated pages. The build had completed, rather than merely being initiated. Existing build ID: `jNpR3bF69vFW5vjQb6tjt`.

| Recovered work | Evidence / disposition |
| --- | --- |
| Original and HOLD-resolution baselines | Original533 hash table in HOLD report; resume534 capture; original533 verified byte-identical before resume. |
| Regulatory gate / implementation | Fresh source response files and gate completion timestamp; current article source and reversible editorial model. Reused. |
| Lint / TypeScript / build | Actual CLI completion records, exit0, build output and current generated build. Reused; no costly rerun. |
| Browser / keyboard / regression / images | baseline-browser.json, final-browser.json, exception/hydration logs, focus observations and ten inspected PNGs with hashes. Reused. |
| Cheap final assertions | verify.cjs rerun during recovery to confirm evidence and current tree still agree. |
| Protected static PDF HTTP behavior | Previously insufficient direct HTTP evidence; local pdf-probe.cjs executed once during recovery. PASS. |
| Implementation report / cleanup / final integrity | Outstanding at recovery; completed in this resumed finalization. |
| Initial network failures / Adobe403 | Retained as failures, not counted as successful requests. |
| Fresh renderer/schema enhancement | OUT OF SCOPE; explicitly rejected/deferred. |

No runtime work restarted, no new editorial changes, and no existing article edited during recovery.

## 3. Repository preflight

| State | Original entry | HOLD-resolution / resume entry |
| --- | --- | --- |
| Branch | main | main |
| HEAD | 02d2e2e7459e5e12e540177d36f19a069b4dc601 | 02d2e2e7459e5e12e540177d36f19a069b4dc601 |
| Modified tracked | 3 | 3 |
| Untracked | 131 | 132 |
| Index | empty | empty |
| Tracked/nonignored inventory | 533 | 534 |
| Original unrelated untracked | 103 | 103 |
| Articles / SEO landings / categories | 21 /18 /5 | 21 /18 /5 |
| Fixed / unique sitemap URLs | 5 /49 | 5 /49 |

Both expected baselines matched. Original533 hashes were recovered from the actual HOLD report and reconciled to the resume tree before any resumed runtime write. Resume534 includes the HOLD report, whose SHA-256 is `73ad27777e04ca1a24bd0cf16d7b5b4d401d1f01574b38801db2d93ac5cf2a4e`. ID22/contentID/slug collision check passed. Inventories use NUL-delimited Git paths, including the existing Unicode filename. No reset/restore/checkout/stash/clean used.

## 4. Controlling documents

| Document | Entry/final identical SHA-256 |
| --- | --- |
| docs/growth-ehf-regulatory-baseline-v1.0.md | 085a8a8f7a858c5bc833a9f116b5e2cc72edc02f9979e2c92ec3723537198f3d |
| docs/growth-ehf-technical-roadmap-handover-v1.0.md | 06ef9001385dfa594de4dd6c06c1c8e3fc4099b63839d186bac7aca3d1a62ca6 |
| docs/growth-ehf-06a1e-published-content-regulatory-audit.md | 95cc4b80642b6b435f756812acd2a05459292fdd7e3332cfcce6039fac9e56f9 |
| docs/growth-ehf-06a1h2-regulatory-content-corrections.md | a6e40c6167e5e4b4798c7d4f3690bcbb821d857decc6e5b7a8a103c27d09be33 |
| docs/growth-ehf-06b3-a02-ehf-educational-article.md | bd1ca0821e7b64a8e7a9450c9771233beed03c224a0dad65387833cd34910219 |
| docs/growth-ehf-06c3-a03-enk-as-article.md | 655403991987beb807c1461fc5c54bab8bd5186962d29a93afea3bb9998294c4 |
| docs/growth-ehf-06d1b-live-serp-competitor-research.md | e2eaa401b00369630f90a82413a14bf160531d489d031696d7cc6ee975d19c2c |

Reviewed accepted findings and relevant implementation/product/source sections with existing context. All seven documents remain byte-identical. Regulatory Baseline v1.0 remains controlling; official publications remain authoritative. RB-OQ-001–005 remain OPEN and technical-roadmap candidates retain their existing statuses. This report does not revise the baseline or handover.

## 5. Regulatory source retrieval results

**13/13 required official sources retrieved HTTP200 and substantively inspected**; two primary vendor technical pages also HTTP200. Initial restricted-network requests failed with DNS ENOTFOUND; authorized `node --use-system-ca .ehf-a04-tmp/sources.cjs` rerun succeeded without disabling TLS verification. HTTP200 alone was not a legal check. Gate completion: **2026-12-04T13:33:42.684Z UTC**, before runtime writes.

### LEG-001

- Official/primary title: [Lov om endringer i bokføringsloven og enkelte andre lover på finansmarkedsområdet (pliktig digital bokføring og e-fakturering mv.) - Lovdata](https://lovdata.no/dokument/LTI/lov/2026-06-19-39).
- Requested: `https://lovdata.no/dokument/LTI/lov/2026-06-19-39`; final: `https://lovdata.no/dokument/LTI/lov/2026-06-19-39`.
- Actual retrieval: 2026-12-04T13:30:21.489Z UTC; HTTP 200; substantive passages inspected.
- Classification/date: Binding enacted amendment; 19 June 2026; announced19June12:05.
- Relevant provision/passage: Part I §3 nr.3; §10 second/fourth; §13 second. Supported A04 claims: R01/R04/R05/R08/R10/R11.
- Passage support / limitations (paraphrase): Structured automated invoice definition; B2B goods/services scope; invoice retained in original format. Commencement separate; not complete consolidated-law certification.
- UTF-8 retrieved HTML SHA-256: `8d7a2dd51866fd4f4d443f6d9caa11056cc599fef43c7fd7e909d3360bb5b89b`.

### LEG-002

- Official/primary title: [Delt ikraftsetting av lov 19. juni 2026 nr. 39 om endringer i bokføringsloven og enkelte andre lover på finansmarkedsområdet (pliktig digital bokføring og e-fakturering mv.) - Lovdata](https://lovdata.no/dokument/LTI/forskrift/2026-06-19-1154).
- Requested: `https://lovdata.no/dokument/LTI/forskrift/2026-06-19-1154`; final: `https://lovdata.no/dokument/LTI/forskrift/2026-06-19-1154`.
- Actual retrieval: 2026-12-04T13:30:21.561Z UTC; HTTP 200; substantive passages inspected.
- Classification/date: Binding commencement regulation; 19 June 2026; announced22June13:20.
- Relevant provision/passage: Part I commencement list. Supported A04 claims: R05/R11.
- Passage support / limitations (paraphrase): §§3/10/11/13 from1January2027; digital-bookkeeping §7 fourth from1January2030. Other-law July dates not invoice deadlines.
- UTF-8 retrieved HTML SHA-256: `216a967b10383c958e370cf84104542a327ea1488e8bbf3fae890cc063741444`.

### LEG-003

- Official/primary title: [Forskrift om overgangsregel til lov 19. juni 2026 nr. 39 om endringer i bokføringsloven og enkelte andre lover på finansmarkedsområdet (pliktig digital bokføring og e-fakturering mv.) - regjeringen.no](https://www.regjeringen.no/no/dokumenter/forskrift-om-overgangsregel-til-lov-19.-juni-2026-nr.-39-om-endringer-i-bokforingsloven-og-enkelte-andre-lover-pa-finansmarkedsomradet-pliktig-digital-bokforing-og-e-fakturering-mv/id3173726/).
- Requested: `https://www.regjeringen.no/no/dokumenter/forskrift-om-overgangsregel-til-lov-19.-juni-2026-nr.-39-om-endringer-i-bokforingsloven-og-enkelte-andre-lover-pa-finansmarkedsomradet-pliktig-digital-bokforing-og-e-fakturering-mv/id3173726/`; final: `https://www.regjeringen.no/no/dokumenter/forskrift-om-overgangsregel-til-lov-19.-juni-2026-nr.-39-om-endringer-i-bokforingsloven-og-enkelte-andre-lover-pa-finansmarkedsomradet-pliktig-digital-bokforing-og-e-fakturering-mv/id3173726/`.
- Actual retrieval: 2026-12-04T13:30:21.561Z UTC; HTTP 200; substantive passages inspected.
- Classification/date: Binding transitional regulation; 25 September 2026; immediate effect.
- Relevant provision/passage: §1 and Part II. Supported A04 claims: R05/R06/R11.
- Passage support / limitations (paraphrase): Receipt obligation may be fulfilled by1January2030; distinguish fulfilment from formal 2027 §10 commencement.
- UTF-8 retrieved HTML SHA-256: `08ce56e34ed76a453f3b1ca2f29a6ec148f636ccb3616b844ec2634dc8440989`.

### LEG-004

- Official/primary title: [Forskrift om endring i bokføringsforskriften - Lovdata](https://lovdata.no/dokument/LTI/forskrift/2026-09-29-1933).
- Requested: `https://lovdata.no/dokument/LTI/forskrift/2026-09-29-1933`; final: `https://lovdata.no/dokument/LTI/forskrift/2026-09-29-1933`.
- Actual retrieval: 2026-12-04T13:30:21.562Z UTC; HTTP 200; substantive passages inspected.
- Classification/date: Binding amending regulation; 29 September 2026; corrected5October2026.
- Relevant provision/passage: Future §1-2; §5-2-9; §§7-7/7-8; Part II. Supported A04 claims: R02/R04/R05/R07/R11.
- Passage support / limitations (paraphrase): Approved EHF/Peppol standards v3+; parties may agree other qualifying structured formats in2027–2029. Literal exception wording inspected; individual/service eligibility unresolved.
- UTF-8 retrieved HTML SHA-256: `21c1d88379e348d8772a9844886e64a744359b8ad79788d4a8647e15746bb38d`.

### LEG-005

- Official/primary title: [Forskrifter til lovendringer om digital bokføring og e-fakturering - Skatteetaten](https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/forskrifter-til-lovendringer-om-digital-bokforing-og-e-fakturering/).
- Requested: `https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/forskrifter-til-lovendringer-om-digital-bokforing-og-e-fakturering/`; final: `https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/forskrifter-til-lovendringer-om-digital-bokforing-og-e-fakturering/`.
- Actual retrieval: 2026-12-04T13:30:21.562Z UTC; HTTP 200; substantive passages inspected.
- Classification/date: Administrative interpretation; Published/issued30September2026.
- Relevant provision/passage: Electronic invoices; alternate formats; exceptions; electronic availability. Supported A04 claims: R01/R04/R05/R06/R07/R11.
- Passage support / limitations (paraphrase): PDF does not have required structured characteristics; practical capability transition; availability exception repeal from2027 differs from2030 bookkeeping. Guidance is not full exception eligibility advice.
- UTF-8 retrieved HTML SHA-256: `6cbed267cff9de420c86e30c9baef00ad9b00522a98eee87606a5f0619158c29`.

### LEG-006

- Official/primary title: [Dispensasjon fra enkelte bestemmelser i bokføringsloven og bokføringsforskriften - Skatteetaten](https://www.skatteetaten.no/rettskilder/type/uttalelser/uttalelser/dispensasjon-fra-enkelte-bestemmelser-i-bokforingsloven-og-bokforingsforskriften/).
- Requested: `https://www.skatteetaten.no/rettskilder/type/uttalelser/uttalelser/dispensasjon-fra-enkelte-bestemmelser-i-bokforingsloven-og-bokforingsforskriften/`; final: `https://www.skatteetaten.no/rettskilder/type/uttalelser/uttalelser/dispensasjon-fra-enkelte-bestemmelser-i-bokforingsloven-og-bokforingsforskriften/`.
- Actual retrieval: 2026-12-04T13:30:21.856Z UTC; HTTP 200; substantive passages inspected.
- Classification/date: Administrative interpretation / dispensation practice; Published/issued2October2026.
- Relevant provision/passage: §§5.1–5.3. Supported A04 claims: R04/R05.
- Passage support / limitations (paraphrase): Qualifying exceptions can allow PDF without application; dispensation separately decided. Existing PDF practice is not automatic grounds for relief.
- UTF-8 retrieved HTML SHA-256: `1139d50ce5cea6c467582bd37f9c05f4f0cffe4c95cd4351165b23d7885edde6`.

### LEG-007

- Official/primary title: [Krav til å utstede elektronisk faktura fra 1. januar 2027 – spørsmål og svar - Skatteetaten](https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/krav-til-a-utstede-elektronisk-faktura-fra-1.-januar-2027--sporsmal-og-svar/).
- Requested: `https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/krav-til-a-utstede-elektronisk-faktura-fra-1.-januar-2027--sporsmal-og-svar/`; final: `https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/krav-til-a-utstede-elektronisk-faktura-fra-1.-januar-2027--sporsmal-og-svar/`.
- Actual retrieval: 2026-12-04T13:30:21.856Z UTC; HTTP 200; substantive passages inspected.
- Classification/date: Administrative interpretation / Q&A; Published/issued1December2026.
- Relevant provision/passage: Introduction; email; PDF supplements. Supported A04 claims: R01/R05/R06/R09/R10/R11.
- Passage support / limitations (paraphrase): ELMA or another Peppol-approved SMP; system-to-system exchange; mandatory information cannot exist only in an attached PDF. No new enforcement/VAT advice introduced.
- UTF-8 retrieved HTML SHA-256: `37e31a5352f559d0e9031bf36ccffc0b2796eec43c4e886004be3c1ae9feaa50`.

### TECH-001

- Official/primary title: [Elektronisk handelsformat (EHF) \| Anskaffelser.no](https://www.anskaffelser.no/kategorispesifikk-veiledning/fagsystemer-digitale-anskaffelser/elektronisk-handelsformat-ehf).
- Requested: `https://www.anskaffelser.no/kategorispesifikk-veiledning/fagsystemer-digitale-anskaffelser/elektronisk-handelsformat-ehf`; final: `https://www.anskaffelser.no/kategorispesifikk-veiledning/fagsystemer-digitale-anskaffelser/elektronisk-handelsformat-ehf`.
- Actual retrieval: 2026-12-04T13:30:21.857Z UTC; HTTP 200; substantive passages inspected.
- Classification/date: DFØ implementation guidance; Updated13August2026.
- Relevant provision/passage: EHF definition and exchange/network sections. Supported A04 claims: R02/R09.
- Passage support / limitations (paraphrase): Standardized specifications, harmonized with Peppol; data and network roles. No Jobbleder capability/certification claim.
- UTF-8 retrieved HTML SHA-256: `9dc2f60b373c05e310dba85edca810fbaf00fc30bd019eb2e19b4e6d5f021556`.

### TECH-002

- Official/primary title: [Peppol Interoperability Framework - OpenPeppol](https://peppol.org/learn-more/peppol-interoperability-framework/).
- Requested: `https://peppol.org/learn-more/peppol-interoperability-framework/`; final: `https://peppol.org/learn-more/peppol-interoperability-framework/`.
- Actual retrieval: 2026-12-04T13:30:21.858Z UTC; HTTP 200; substantive passages inspected.
- Classification/date: OpenPeppol framework guidance; No publication/revision date observed.
- Relevant provision/passage: Four-corner model; capability lookup; AP validation. Supported A04 claims: R02/R06/R12.
- Passage support / limitations (paraphrase): SML/SMP capability discovery and service-provider exchange/validation; transport does not establish buyer approval or factual accuracy.
- UTF-8 retrieved HTML SHA-256: `8704a892bec8c7acea7cded7c8a7b18377756b243565fc8b0a317549ac05c9cd`.

### TECH-003

- Official/primary title: [Norway - OpenPeppol](https://peppol.org/learn-more/country-profiles/norway/).
- Requested: `https://peppol.org/learn-more/country-profiles/norway/`; final: `https://peppol.org/learn-more/country-profiles/norway/`.
- Actual retrieval: 2026-12-04T13:30:21.859Z UTC; HTTP 200; substantive passages inspected.
- Classification/date: OpenPeppol country guidance; Updated16March2026.
- Relevant provision/passage: National context; DFØ authority. Supported A04 claims: R02/R13.
- Passage support / limitations (paraphrase): Norwegian EHF/Peppol context and public-sector adoption; historical usage statistics not used as current market evidence.
- UTF-8 retrieved HTML SHA-256: `5cbc749fe88cc145fb4d8f8f6f187c8940db0cff907de85e8d3564fd35513285`.

### TECH-004

- Official/primary title: [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/).
- Requested: `https://docs.peppol.eu/poacc/billing/3.0/bis/`; final: `https://docs.peppol.eu/poacc/billing/3.0/bis/`.
- Actual retrieval: 2026-12-04T13:30:23.243Z UTC; HTTP 200; substantive passages inspected.
- Classification/date: Official technical specification; Observed version3.0.22; no date inferred.
- Relevant provision/passage: §6; §7.2.10 Binary objects; §15.1 validation. Supported A04 claims: R02/R09/R10/R11.
- Passage support / limitations (paraphrase): Structured fields and accompanying binary attachments with MIME/filename constraints; technical validation is not a guarantee about underlying work/prices.
- UTF-8 retrieved HTML SHA-256: `379a4682ebd3480cf5760088814ff0228cde5067541dcd7421ac0ea7160bc8bd`.

### TECH-005

- Official/primary title: [BIS Invoice Response 3.2](https://docs.peppol.eu/poacc/upgrade-3/profiles/63-invoiceresponse/).
- Requested: `https://docs.peppol.eu/poacc/upgrade-3/profiles/63-invoiceresponse/`; final: `https://docs.peppol.eu/poacc/upgrade-3/profiles/63-invoiceresponse/`.
- Actual retrieval: 2026-12-04T13:30:23.244Z UTC; HTTP 200; substantive passages inspected.
- Classification/date: Official technical specification; Observed BIS Invoice Response3.2.
- Relevant provision/passage: §§2.1.1,2.1.2,2.2. Supported A04 claims: R12.
- Passage support / limitations (paraphrase): Transport acknowledgement, business decision and optional informative invoice response differ. Initiated payment is not settlement evidence.
- UTF-8 retrieved HTML SHA-256: `e20c95f0b89dc7800a8011c1e6f36858dddccda6a840b29784d1d25a82f54392`.

### REF-003

- Official/primary title: [Krav til digitalisering i offentleg regelverk \| Anskaffelser.no](https://www.anskaffelser.no/nn/anskaffelsesregelverk/krav-til-digitalisering-i-offentleg-regelverk).
- Requested: `https://www.anskaffelser.no/nn/anskaffelsesregelverk/krav-til-digitalisering-i-offentleg-regelverk`; final: `https://www.anskaffelser.no/nn/anskaffelsesregelverk/krav-til-digitalisering-i-offentleg-regelverk`.
- Actual retrieval: 2026-12-04T13:30:23.244Z UTC; HTTP 200; substantive passages inspected.
- Classification/date: DFØ public-procurement guidance; Updated15December2025.
- Relevant provision/passage: Elektronisk faktura og betaling. Supported A04 claims: R13.
- Passage support / limitations (paraphrase): Established public-procurement EHF/BIS requirements. Approved example asks the supplier to check actual requirements/references; no universal procurement-threshold claim.
- UTF-8 retrieved HTML SHA-256: `301a5458390ce70359e8a2bffaded794d68719258deb7c388ccf00915803b7c7`.

### OCR-001

- Official/primary title: [Opplæring og bruk av fakturatolk (tidl. OCR-tolk) - Unimicro hjelpeartikler](https://hjelp.unimicro.no/opplaering-og-bruk-av-fakturatolk).
- Requested: `https://hjelp.unimicro.no/opplaering-og-bruk-av-fakturatolk`; final: `https://hjelp.unimicro.no/opplaering-og-bruk-av-fakturatolk`.
- Actual retrieval: 2026-12-04T13:30:23.244Z UTC; HTTP 200; substantive passages inspected.
- Classification/date: Primary vendor technical documentation, not law; Visible updated15September2026.
- Relevant provision/passage: Fakturatolk training and correction. Supported A04 claims: R03.
- Passage support / limitations (paraphrase): Automatic PDF/image field recognition; changed layout/supplier may require correction. Observed product explanation, not authenticated testing.
- UTF-8 retrieved HTML SHA-256: `0148d426e54e5e96d3204effa98680a28d313eee46394a91a293b6a882768ad8`.

### OCR-002

- Official/primary title: [Bilag inn til Dokumentflyt – Zirius Økonomisystem](https://support.zirius.no/hjelp/zirius-erp/dokumentflyt/bilag-inn-til-dokumentflyt/).
- Requested: `https://support.zirius.no/hjelp/zirius-erp/dokumentflyt/bilag-inn-til-dokumentflyt/`; final: `https://support.zirius.no/hjelp/zirius-erp/dokumentflyt/bilag-inn-til-dokumentflyt/`.
- Actual retrieval: 2026-12-04T13:30:23.245Z UTC; HTTP 200; substantive passages inspected.
- Classification/date: Primary vendor technical documentation, not law; No publication/revision date observed.
- Relevant provision/passage: EHF intake and OCR-tolk. Supported A04 claims: R03.
- Passage support / limitations (paraphrase): PDF/scanned interpretation versus standardized EHF values; recognition depends on scan quality/layout. No proof that OCR alone satisfies sending obligations.
- UTF-8 retrieved HTML SHA-256: `54d39c13eb1740813f2ea487a2a3b36b2e67f559068a86c8c8c503e199491be7`.

### OCR-003 — Adobe: two distinct outcomes

Requested/final direct URL: `https://helpx.adobe.com/acrobat/desktop/create-documents/scan-documents-to-pdfs/recognize-text.html` / `https://helpx.adobe.com/acrobat/desktop/create-documents/scan-documents-to-pdfs/recognize-text.html`. Node retrieval 2026-12-04T13:31:32.927Z UTC: **HTTP403, Access Denied — FAILED**, SHA-256 of denial response `c57a4a2dcfd63d351f361510a6914edea93b2fa1440b84c10e94c7adf4185dcd`. That request is not a successful substantive retrieval.

The public web reader separately returned [Recognize text in scanned documents](https://helpx.adobe.com/acrobat/desktop/create-documents/scan-documents-to-pdfs/recognize-text.html); observation recorded 2026-12-04T13:33:40.674Z UTC; reader HTTP status not exposed. Its substantive OCR section was inspected through reader open/find: update22October2026, image-text recognition to searchable/selectable text, followed by accuracy review. It supports the OCR definition in R03, alongside directly retrieved OCR-001/002. Classification: primary technical/product documentation, not legal authority. No full-page HTTP fingerprint is claimed for the reader result. This supplemental source does not expand the six public references.

## 6. Claim-to-source evidence matrix

| Claim | Approved subject | Actual support | Assessment |
| --- | --- | --- | --- |
| A04-R01 | Ordinary PDF is not itself structured invoice | LEG-001 §3 nr.3; LEG-005/007 | PASS: technical PDF reading does not change statutory format classification. |
| A04-R02 | Standardized machine-readable EHF fields | TECH-001; TECH-004 §6; LEG-004 §5-2-9 | PASS: data structure distinguished from visual appearance and network. |
| A04-R03 | PDF text extraction, interpretation and OCR | OCR-001/002; Adobe reader OCR-003 | PASS technical observation; no OCR compliance guarantee or exclusively manual-PDF assertion. |
| A04-R04 | Continued PDF use where structured format not required | LEG-001 §10; LEG-005/006/007 | PASS with other documentation rules, transition and applicable exceptions. |
| A04-R05 | 2027 B2B issuing scope / transition | LEG-001/002/003/004; LEG-005/007 | PASS: qualified bookkeeping parties, dates and exceptions; no all-business universal rule. |
| A04-R06 | ELMA or approved SMP qualification | LEG-007 introduction; TECH-002 | PASS: exact qualification retained before2030. |
| A04-R07 | Alternate structured formats by agreement | LEG-004 Part II; LEG-001 definition | PASS: exact1January2027–31December2029 and party-agreement/structure requirements preserved. |
| A04-R08 | Consumers outside new B2B sending duty | LEG-001 §10; LEG-005/007 | PASS: other invoice rules continue. |
| A04-R09 | Relevant constrained supporting documents | TECH-004 §7.2.10; LEG-007 | PASS: applicable format/regulatory limits explicit; no unrestricted Jobbleder attachment support claim. |
| A04-R10 | Required data belongs inside structured invoice | LEG-007 PDF-supplement passage | PASS: supporting PDF does not replace required fields. |
| A04-R11 | Visualization / original retention / other duties | LEG-001 §13; LEG-002; LEG-004/005; TECH-004 | PASS: readable view distinct from original structured data. Availability and2030 bookkeeping remain distinct; not every attachment classified here. |
| A04-R12 | Delivery / business approval / payment | TECH-005 §§2.1.1/2.1.2/2.2 | PASS: independent definitions, no universal status availability or payment guarantee. |
| A04-R13 | Municipality example | REF-003; TECH-001/003 | PASS: investigate applicable procurement rules and references, no blanket threshold conclusion. |
| A04-R14 | Current product and pre-launch communication | Accepted A02/A03 sources; protected marketing landings and instructions | PASS for approved marketing baseline: customers/projects/work, documents, free watermarked PDF/manual sending; EHF unavailable. No App accessed or authenticated feature test. |

## 7. Regulatory gate assessment

**PASS, with recorded limits.** All material approved legal/technical claims have substantive support at their stated qualified level; no material contradiction requiring an editorial change found. The original failed/blocked checks were not reused as fresh PASS evidence. Adobe403 is explicitly a failed direct request with a distinct successful public-reader observation; required official sources are independently accessible.

The full literal future §1-2 was visible in LEG-004, but RB-OQ-001–004 remain unresolved: goods/services relief wording, service-only application, turnover edge cases and entity-specific exclusions. No detailed exception advice or public NOK50,000 threshold introduced. RB-OQ-005 historical FAQ-schema discrepancy unchanged. No legal certification, product compliance guarantee or individual advice claimed.

## 8. Article implementation architecture

Typed `ehfA04: BlogPost` in the new content file; type-only BlogPost import and existing APPLICATION_URL import. Single import/array registration before A03 in the existing collection. Existing paragraph, heading, list, linkedParagraph, textLink, table, processDiagram, note and link blocks reused. No renderer, CSS, component, type field, dependency or schema-policy modification.

The two approved arrow-text paths become existing process figures, with exact nodes and approved captions; existing H3s remain. Figure labels reuse the approved H3 text and flow titles reuse the first-node text. Three bold-label definitions become independent neutral note blocks with exact words; no ordered lifecycle list or connecting arrows. The explicit pre-launch paragraph uses the existing note treatment. Markdown emphasis is mapped to existing block presentation without new inline-HTML support. Final registration uses the existing CTA-link block/constant. Source list becomes six existing contextual links.

## 9. Exact article metadata

Implemented values:

```json
{
  "id": 22,
  "contentId": "EHF-A04",
  "author": {
    "name": "Jobbleder",
    "type": "Organization"
  },
  "title": "EHF eller PDF-faktura – hva er forskjellen?",
  "slug": "ehf-eller-pdf-faktura",
  "summary": "Lær forskjellen mellom EHF og PDF-faktura, hvordan fakturadata behandles, og når du kan bruke de ulike formatene i bedriften din.",
  "category": "Faktura",
  "tags": [
    "EHF",
    "PDF",
    "faktura",
    "håndverker"
  ],
  "createdAt": "2026-12-04",
  "seoTitle": "EHF eller PDF-faktura? Se forskjellene",
  "seoDescription": "Hva er forskjellen på EHF og PDF-faktura? Se hvordan formatene fungerer, når de kan brukes, og hva elektronisk fakturering betyr for bedriften din.",
  "relatedTopic": "faktura"
}
```

Canonical: `https://www.jobbleder.no/blogg/ehf-eller-pdf-faktura`. Existing title template renders **EHF eller PDF-faktura? Se forskjellene | Jobbleder**, one suffix. Language attribute **no**, existing Norwegian configuration. Date **2026-12-04 is provisional local preparation**, explicitly commented in source; reconcile actual publication date, visible date and Article datePublished before owner-authorized R05. This is not an assertion of prior public publication.

## 10. Editorial fidelity verification

PASS: parsed directly from the original approved article slice; UTF-8 trimmed slice SHA-256 `f5aafa05ac4fb109eff3e433989cde2bfa940758946ac2216d6079a15fd3de18`. **111 approved editorial blocks** recover exactly after reversing structural transformations and removing the four authorized standalone contextual links. All approved paragraphs, examples, headings, lists, cells, FAQs, disclaimer and final sentence retain their words/order. No independent editing or optimization.

Actual rendered text was compared in order at every width. Diagram paths were compared as their four ordered nodes; table cells and FAQ/heading structure separately matched. H1 is emitted once by existing header.

| Required element | Actual verified count |
| --- | --- |
| h1 | 1 |
| h2 | 14 |
| h3 | 14 |
| summary | 7 |
| comparisonRows | 8 |
| diagrams | 2 |
| nodesEach | 4 |
| supportingDocuments | 5 |
| tradeExamples | 4 |
| lifecycleDefinitions | 3 |
| preparationItems | 7 |
| faqs | 8 |
| sourceReferences | 6 |
| editorialLinks | 7 |

Body hierarchy is 14 H2 and14 H3 (two diagram subsections, four examples, eight FAQ questions); generated related-guide/article headings are separately excluded. A01’s accepted exact agreement/recipient paragraphs remain in the unchanged21-record baseline; no A01 rewrite or inbound-link insertion. No prohibited universal PDF/EHF/manual-processing, guaranteed acceptance/payment, current EHF/attachments/status tracking, launch/pricing, detailed eligibility or compliance promise introduced.

## 11. Editorial and rendered word counts

| Measure | Actual words |
| --- | --- |
| Approved H1 plus approved body, including headings/lists/table cells/diagram nodes/source labels/CTAs | 1739 |
| Approved body only | 1733 |
| Rendered article body plus H1, including authorized link labels/captions/reused figure labels | 1789 |
| Total visible main-area text, including hero/breadcrumb/date/tags and generated related sections | 2101 |

Unicode token method: `[\p{L}\p{N}]+(?:[-–][\p{L}\p{N}]+)*`. Markdown separators/emphasis and decorative arrows excluded. Article count excludes global navigation/footer and generated related sections; visually hidden table caption is not visible text. All five widths produced the same1,789 article /2,101 main-area count. Added visible words are the approved captions, four authorized contextual labels and reused diagram-label text required by the existing component.

## 12. Visual component implementation

| Visual | Implementation / verified result |
| --- | --- |
| A04-V01 | One semantic three-column/eight-data-row table; exact cells; caption, col/row scopes; labeled tabindex0 region; native horizontal scrolling. |
| A04-V02A | Four exact PDF processing nodes and exact approved caption; existing ProcessDiagram figure, list semantics and hidden decorative arrows. |
| A04-V02B | Four exact EHF processing nodes and exact approved caption; equivalent treatment, no validation/correctness guarantee. |
| A04-V03 | Four examples remain ordinary approved H3/paragraph content; no extra table or fictional product screenshot. |
| A04-V04 | Three exact independent neutral notes; no arrows, ordered list, status product UI or mandatory sequence. |

All ten actual production-preview PNGs visually inspected before recovery; retained hashes verify they still match the inspected evidence. Full-length captures use expanded viewport height at the requested widths to avoid headless compositing artifacts; focused captures show the target below the existing sticky header. No screenshot fabrication, image generation, runtime styling change or browser DOM rewrite of editorial text.

## 13. Internal linking verification

| Approved anchor | Exact destination | Representation |
| --- | --- | --- |
| de nye kravene til elektronisk fakturering fra 1. januar 2027 | /blogg/nye-krav-til-e-fakturering-2027 | Inline exact substring in introduction |
| hva en EHF-faktura er | /blogg/hva-er-ehf-faktura | Standalone after EHF definition |
| hvilke krav som gjelder for ENK og AS | /blogg/ehf-faktura-enk-og-as | Standalone after2027 PDF section |
| fra timeliste til faktura | /blogg/timeliste-og-faktura | Standalone after timesheet example |
| dagens fakturaprogram | /fakturaprogram-gratis | Standalone after product section |
| EHF-fakturering i Jobbleder | /ehf-faktura | Inline in exact final secondary sentence |
| Prøv Jobbleder gratis | https://app.jobbleder.no/ | Primary CTA via verified APPLICATION_URL |

All seven exact anchors/destinations occur once in the article; all six local destinations returned200 and all links passed keyboard focus. Only the four standalone labels add editorial link text; no surrounding paragraph rewritten. Final secondary sentence retains “Les mer om ….” structure and period. A05 `/blogg/hvordan-sende-ehf-faktura` is absent from active links/sitemap. No manual inbound cluster links added.

## 14. Official source-link verification

| Exact approved label | Verified destination |
| --- | --- |
| Skatteetaten – Krav til å utstede elektronisk faktura fra 1. januar 2027 – spørsmål og svar. | https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/krav-til-a-utstede-elektronisk-faktura-fra-1.-januar-2027--sporsmal-og-svar/ |
| Skatteetaten – Forskrifter til lovendringer om digital bokføring og e-fakturering. | https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/forskrifter-til-lovendringer-om-digital-bokforing-og-e-fakturering/ |
| Lovdata – Lov om endringer i bokføringsloven og enkelte andre lover på finansmarkedsområdet. | https://lovdata.no/dokument/LTI/lov/2026-06-19-39 |
| DFØ – Elektronisk handelsformat (EHF). | https://www.anskaffelser.no/kategorispesifikk-veiledning/fagsystemer-digitale-anskaffelser/elektronisk-handelsformat-ehf |
| OpenPeppol – Peppol BIS Billing 3.0. | https://docs.peppol.eu/poacc/billing/3.0/bis/ |
| OpenPeppol – Peppol BIS Invoice Response. | https://docs.peppol.eu/poacc/upgrade-3/profiles/63-invoiceresponse/ |

Exactly six approved public references, with recognizable exact labels and final punctuation; each matches fresh successful official retrieval. Other inspected official/OCR material is internal evidence only. Source order and legal disclaimer placement match approved copy. Existing external-textLink convention is preserved: ordinary external anchors, no added target/rel policy; primary registration CTA retains existing target=_blank/rel=noreferrer. Source and CTA focus/behavior were inspected without navigating the App or production sources from the local test browser.

## 15. SEO and structured-data verification

PASS under the **amended criteria**. A04 local production route200; one approved H1; exact title/description; canonical and og:url both `https://www.jobbleder.no/blogg/ehf-eller-pdf-faktura`; sitemap/discovery match. No noindex/nofollow metadata; inherited policy and existing Norwegian lang=no preserved. Existing social metadata behavior retained. Generated OG image HTTP200, image/png,1200×630, visually verified.

Exactly one Article JSON-LD record. Field set unchanged: `@context,@type,headline,description,datePublished,author,publisher`. Correct Jobbleder Organization author/publisher and approved headline/summary/date. No FAQPage added. No explicit Article url/mainEntityOfPage/@id exists, consistently with existing articles; this is **not an A04 failure** under the owner amendment. URL independently verified by canonical, OG, routing and sitemap. Semantic “Brødsmuler” navigation retains Hjem/Blogg/title. No global SEO/schema/sitemap implementation change.

## 16. Sitemap and content inventory

PASS: **22 articles +18 SEO landings +5 categories +5 fixed routes =50 unique URLs**, local sitemap200. A04 occurs exactly once, all49 previous URLs remain, A05 absent. ID22/contentID/slug registered once. Blog and Faktura-category listing discovery passed at375/1440, with all prior article links retained. Existing related-article behavior is derived from the collection; expected card/recommendation changes are distinguished from unchanged editorial content.

## 17. Responsive browser verification

| Width | Page overflow | Region client/scroll width | Typography | Diagrams / wrapping / CTA / footer |
| --- | --- | --- | --- | --- |
| 320px | None | 257/560 | 16px/32px | PASS |
| 375px | None | 312/560 | 16px/32px | PASS |
| 768px | None | 705/705 | 16px/32px | PASS |
| 1024px | None | 768/768 | 16px/32px | PASS |
| 1440px | None | 768/768 | 16px/32px | PASS |

Article readability, full heading/paragraph wording, node bounds/wrapping, source/internal links, CTAs, notes and footer checked at all five widths. Zero Runtime exceptions, console errors or hydration errors in final CDP records. Each diagram node stays inside its figure bounds; all content available. Narrow-table offscreen columns are reachable by native region scrolling and are not page overflow. No unexpected clipping. Analytics requests intercepted before forwarding: 84 synthetic204 responses to handshake/footprint; external requests would be blocked. No registration/login/invoice/payment/generator operation submitted.

## 18. Keyboard and accessibility observations

**70/70 targets passed**: each width reached all13 article links (seven approved editorial including primary/secondary CTA, six sources) plus one table region through actual Tab events. Observed target indices were0–13 in DOM order at every width. All matched :focus-visible with visible outlines: links/table3px solid; existing primary CTA1px native auto. No focus API substituted for keyboard traversal.

ArrowRight moved table scrollLeft from0 to303px at320 and248px at375; all columns fit at768/1024/1440. Header scope/caption/region labeling verified. Figures use labeled semantic ordered lists for processing only; decorative arrows aria-hidden. Lifecycle notes are independent nonsequential divs. FAQs remain headings/paragraphs, no accordion or schema extension. Focused review is not formal accessibility/WCAG or assistive-technology certification.

## 19. Existing-content regression verification

**28/28 comparisons PASS**:14 HTML routes ×375/1440, against pre-implementation local production capture. All metadata/canonical/JSON-LD unchanged; own main DOM identical for12 protected content routes after excluding derived related-article cards. Blog/category card additions are expected and all old links remain.

| Route | Own content / derived change |
| --- | --- |
| / | Own DOM identical; related recommendations excluded |
| /ehf-faktura | Own DOM identical; related recommendations excluded |
| /blogg/nye-krav-til-e-fakturering-2027 | Own DOM identical; related recommendations excluded |
| /blogg/hva-er-ehf-faktura | Own DOM identical; related recommendations excluded |
| /blogg/ehf-faktura-enk-og-as | Own DOM identical; related recommendations excluded |
| /fakturaprogram-gratis | Own DOM identical; related recommendations excluded |
| /faktura-krav | Own DOM identical; related recommendations excluded |
| /lage-faktura | Own DOM identical; related recommendations excluded |
| /instruksjoner | Own DOM identical; related recommendations excluded |
| /blogg/timeliste-og-faktura | Own DOM identical; related recommendations excluded |
| /blogg/gratis-timeliste-mal | Own DOM identical; related recommendations excluded |
| /timeliste-mal | Own DOM identical; related recommendations excluded |
| /blogg | Expected A04 card addition |
| /blogg/kategori/faktura | Expected A04 card addition |

Removing only A04 reproduces all21 entry records exactly. Article JSON digest before / final filtered: `732e7a22e3c7fd1570d4dfd2d0737f79054c4123a810de23d927bf4a0c99036d` / `732e7a22e3c7fd1570d4dfd2d0737f79054c4123a810de23d927bf4a0c99036d`. All18 SEO records match: `a5f35de3caccc5e96f03aa08142ca8c3ecb874f4f09e7f1bcb5a61ebb2bebe44` / `a5f35de3caccc5e96f03aa08142ca8c3ecb874f4f09e7f1bcb5a61ebb2bebe44`. Categories unchanged. All accepted A01 corrections, A02/A03 visuals/content, existing media/disclaimers/source links preserved.

Protected static PDF `/downloads/timeliste-mal-jobbleder.pdf`: local HTTP200, application/pdf, 339211 bytes, valid %PDF signature, SHA-256 `42f54b77a0813ad78cb4269c0f1d3b8da6efef0154a2a093c17c639fe2381c48`, identical to phase entry. Existing generator URL `https://laskowskicreative.no/api/jobbleder/user/documents/oneweek-timelist` preserved in source and baseline/final DOM. **Production generator NOT CALLED**; its live backend behavior remains OUT OF SCOPE.

<details><summary>Before/after own-main DOM digests</summary>

| Route | Width | Before SHA-256 | After SHA-256 |
| --- | --- | --- | --- |
| / | 375 | fb1b38a72df6c66d434e904aa7b833016ca0d07627ebc5db33e3a317ba4bf5a5 | fb1b38a72df6c66d434e904aa7b833016ca0d07627ebc5db33e3a317ba4bf5a5 |
| / | 1440 | fb1b38a72df6c66d434e904aa7b833016ca0d07627ebc5db33e3a317ba4bf5a5 | fb1b38a72df6c66d434e904aa7b833016ca0d07627ebc5db33e3a317ba4bf5a5 |
| /ehf-faktura | 375 | b8061ea4ab38d873d721fa511de95683bf98b69faffe7e77d8794ffd2f15db12 | b8061ea4ab38d873d721fa511de95683bf98b69faffe7e77d8794ffd2f15db12 |
| /ehf-faktura | 1440 | b8061ea4ab38d873d721fa511de95683bf98b69faffe7e77d8794ffd2f15db12 | b8061ea4ab38d873d721fa511de95683bf98b69faffe7e77d8794ffd2f15db12 |
| /blogg/nye-krav-til-e-fakturering-2027 | 375 | 94dd0d7e8049fb5210845c3c702e4adf33ad3f1d5cd3f5bad31128c8c60b1371 | 94dd0d7e8049fb5210845c3c702e4adf33ad3f1d5cd3f5bad31128c8c60b1371 |
| /blogg/nye-krav-til-e-fakturering-2027 | 1440 | 94dd0d7e8049fb5210845c3c702e4adf33ad3f1d5cd3f5bad31128c8c60b1371 | 94dd0d7e8049fb5210845c3c702e4adf33ad3f1d5cd3f5bad31128c8c60b1371 |
| /blogg/hva-er-ehf-faktura | 375 | 2e5c92a8c8a4e8c56c75979762016dadd701bf05b92a3c423469cdf7fdb04f4e | 2e5c92a8c8a4e8c56c75979762016dadd701bf05b92a3c423469cdf7fdb04f4e |
| /blogg/hva-er-ehf-faktura | 1440 | 2e5c92a8c8a4e8c56c75979762016dadd701bf05b92a3c423469cdf7fdb04f4e | 2e5c92a8c8a4e8c56c75979762016dadd701bf05b92a3c423469cdf7fdb04f4e |
| /blogg/ehf-faktura-enk-og-as | 375 | b0dd8a5e9ddd7ebf46b034262012df4f50795d5abcbc166d68d2b7da93c87de1 | b0dd8a5e9ddd7ebf46b034262012df4f50795d5abcbc166d68d2b7da93c87de1 |
| /blogg/ehf-faktura-enk-og-as | 1440 | b0dd8a5e9ddd7ebf46b034262012df4f50795d5abcbc166d68d2b7da93c87de1 | b0dd8a5e9ddd7ebf46b034262012df4f50795d5abcbc166d68d2b7da93c87de1 |
| /fakturaprogram-gratis | 375 | 31f5741b0e1f60d6ec47bc81014688982161dab53af80e6b42787cbaf52b9af3 | 31f5741b0e1f60d6ec47bc81014688982161dab53af80e6b42787cbaf52b9af3 |
| /fakturaprogram-gratis | 1440 | 31f5741b0e1f60d6ec47bc81014688982161dab53af80e6b42787cbaf52b9af3 | 31f5741b0e1f60d6ec47bc81014688982161dab53af80e6b42787cbaf52b9af3 |
| /faktura-krav | 375 | 59d067b5efce4f21501f35d12b4a6574560534debe608db7c5c36b6fca592a20 | 59d067b5efce4f21501f35d12b4a6574560534debe608db7c5c36b6fca592a20 |
| /faktura-krav | 1440 | 59d067b5efce4f21501f35d12b4a6574560534debe608db7c5c36b6fca592a20 | 59d067b5efce4f21501f35d12b4a6574560534debe608db7c5c36b6fca592a20 |
| /lage-faktura | 375 | 68e5dfd7f023ce4a3429e9d970285da885763499e98c79e2efbff4dc01d34144 | 68e5dfd7f023ce4a3429e9d970285da885763499e98c79e2efbff4dc01d34144 |
| /lage-faktura | 1440 | 68e5dfd7f023ce4a3429e9d970285da885763499e98c79e2efbff4dc01d34144 | 68e5dfd7f023ce4a3429e9d970285da885763499e98c79e2efbff4dc01d34144 |
| /instruksjoner | 375 | 48b06a43e2d2717925a77969c2d94001425878323961df037c8c4d3eb417cb4c | 48b06a43e2d2717925a77969c2d94001425878323961df037c8c4d3eb417cb4c |
| /instruksjoner | 1440 | 48b06a43e2d2717925a77969c2d94001425878323961df037c8c4d3eb417cb4c | 48b06a43e2d2717925a77969c2d94001425878323961df037c8c4d3eb417cb4c |
| /blogg/timeliste-og-faktura | 375 | ab3141d5c7da1b83e1148055fb20fe0e26f94ec0ce9ddb4e457f2fe8c38c69d2 | ab3141d5c7da1b83e1148055fb20fe0e26f94ec0ce9ddb4e457f2fe8c38c69d2 |
| /blogg/timeliste-og-faktura | 1440 | ab3141d5c7da1b83e1148055fb20fe0e26f94ec0ce9ddb4e457f2fe8c38c69d2 | ab3141d5c7da1b83e1148055fb20fe0e26f94ec0ce9ddb4e457f2fe8c38c69d2 |
| /blogg/gratis-timeliste-mal | 375 | d80e25f5707fa4658942277a7876762257f6f8f44bb311a6ac4eb54c29f20fb3 | d80e25f5707fa4658942277a7876762257f6f8f44bb311a6ac4eb54c29f20fb3 |
| /blogg/gratis-timeliste-mal | 1440 | d80e25f5707fa4658942277a7876762257f6f8f44bb311a6ac4eb54c29f20fb3 | d80e25f5707fa4658942277a7876762257f6f8f44bb311a6ac4eb54c29f20fb3 |
| /timeliste-mal | 375 | 9239edbfdc9d0f8fe744d69ad7ffccd27c6634b7f63c9c504a19e1004905e07a | 9239edbfdc9d0f8fe744d69ad7ffccd27c6634b7f63c9c504a19e1004905e07a |
| /timeliste-mal | 1440 | 9239edbfdc9d0f8fe744d69ad7ffccd27c6634b7f63c9c504a19e1004905e07a | 9239edbfdc9d0f8fe744d69ad7ffccd27c6634b7f63c9c504a19e1004905e07a |
| /blogg | 375 | ed4308ce6d34675cb985e2e1e3ea91bdb7bba5d1799b2734307e7535de56bd8e | 22b9499ef1662d149af380d41f2be81b7f0d2f5845b48910261c0f3d9125faf6 |
| /blogg | 1440 | ed4308ce6d34675cb985e2e1e3ea91bdb7bba5d1799b2734307e7535de56bd8e | 22b9499ef1662d149af380d41f2be81b7f0d2f5845b48910261c0f3d9125faf6 |
| /blogg/kategori/faktura | 375 | 88a598bc30b7201572f9bb67d7b88e215f149d19d643c57ede02a46a230f97b1 | 4f5e5453361b5df70bc5b70cf58832a65730e4266ca5020edc3b3f2a0f05c78f |
| /blogg/kategori/faktura | 1440 | 88a598bc30b7201572f9bb67d7b88e215f149d19d643c57ede02a46a230f97b1 | 4f5e5453361b5df70bc5b70cf58832a65730e4266ca5020edc3b3f2a0f05c78f |

</details>

## 20. Build and static verification

| Executed command | Exit | Actual evidence/result |
| --- | --- | --- |
| npm.cmd run lint | 0 | PASS; completion result retained in conversation. Temporary CJS disabled during lint; no lint config change. |
| node_modules/.bin/tsc.cmd --noEmit --incremental false | 0 | PASS; independent full project validation, not just transpilation. |
| npm.cmd run build | 0 | PASS; Next16.1.6 Turbopack; compiled5.5s,60/60 static pages; A04 present. Completed output retained in conversation and build artifact. |
| node .ehf-a04-tmp/browser.cjs baseline | 0 | 28 baseline route/width observations;49 sitemap URLs; zero exceptions/hydration. |
| node .ehf-a04-tmp/browser.cjs final | 0 | 28 comparisons +five A04 widths;50 URLs;70 focus checks;10 PNGs; zero exceptions/hydration/console errors. |
| node .ehf-a04-tmp/verify.cjs | 0 | Fidelity, DOM, structure, links, metadata, schema, records and integrity assertions PASS; cheap rerun in recovery. |
| node .ehf-a04-tmp/pdf-probe.cjs | 0 | New local static-PDF HTTP check during recovery; production generator not called. |
| git diff --check | 0 | PASS, no whitespace errors; repeated at final integrity boundary. |

Existing warnings only: Node DEP0205 module.register deprecation (also observed in prior accepted builds); Git LF→CRLF future-touch warnings for existing blogProductExample CSS and collection. No unrelated warning fixed; no new project regression found. Runtime did not change during recovery, so valid expensive checks were reused. The initial HOLD’s NOT RUN statuses remain historical in the archive and are superseded by these executed results, not by progress-message inference.

## 21. Visual evidence inventory

Actual local production output for `/blogg/ehf-eller-pdf-faktura`; all ten files inspected.

| Evidence path | Viewport / pixels | Purpose | SHA-256 |
| --- | --- | --- | --- |
| docs/growth-ehf-06d3-a04-evidence/A04-V01-1440.png | 1440px; 1440×703 | Table | ba3f0e1c7376e803de28f317b797b5638d18e50c5322a599d0aee36bdb4c9323 |
| docs/growth-ehf-06d3-a04-evidence/A04-V01-320.png | 320px; 320×886 | Table | 5e8e80551ed24693cd66f6bb11ef270d2e75a4dae8a57168cf106823b0181947 |
| docs/growth-ehf-06d3-a04-evidence/A04-V02A-1440.png | 1440px; 1440×705 | PDF processing | 790e113f51f2203c74066c1cbe35bd5df8525f1c82dbbbbe6993a1e896ed7810 |
| docs/growth-ehf-06d3-a04-evidence/A04-V02A-375.png | 375px; 375×705 | PDF processing | f3924c65f46a6dab09ad0340230f789b5ffd60548c13745a7dd2939f7ccfee3b |
| docs/growth-ehf-06d3-a04-evidence/A04-V02B-1440.png | 1440px; 1440×705 | EHF processing | 42b0936c09255f4671a88a4aa9741658474cf629bc72c7c8ace639276a06ef22 |
| docs/growth-ehf-06d3-a04-evidence/A04-V02B-375.png | 375px; 375×705 | EHF processing | 158c44283918dc4f5a2170955d5a490d217b17134c44593478cb0ec72766f69d |
| docs/growth-ehf-06d3-a04-evidence/A04-V04-375.png | 375px; 375×474 | Independent lifecycle notes | b1149dc9e2820b310234a73e082c3b05a2d3729fa3e52c8a5fae97853f9326eb |
| docs/growth-ehf-06d3-a04-evidence/article-1440.png | 1440px; 1440×13555 | Complete article | 2fbe7aebc45369d7d20989cca9cc9d484fd7e2a23f347600e347efe80e2a7f93 |
| docs/growth-ehf-06d3-a04-evidence/article-375.png | 375px; 375×20891 | Complete article | dca82bd02749ca1d3ffba7eb71b2eb3cd3ec93f486ddf1b0825ed88b28bd0f8d |
| docs/growth-ehf-06d3-a04-evidence/opengraph.png | Generated OG; 1200×630 | Generated social image | bacb05a41fb17d3c3756eee9d855986ef82451150f4be8969c71fdd0ff6ffa19 |

Evidence remains outside public/; not runtime assets. Full captures expand height only; behavior/overflow checks used1000px-high viewports. Focused captures include existing header/context. No image editing or fabricated mockup.

## 22. Repository integrity assessment

Original entry533 and resumed entry534 inventories recovered and retained. All **532 protected files** outside the collection and authorized report update match the resume inventory byte-for-byte. All original533 files except the deliberately changed collection also match:532 unchanged. This protects all103 unrelated original untracked files, A02/A03 files/evidence, all seven controlling documents, dependencies/config, shared renderer/types/styles/components and PDF assets.

Only collection source additions are `import { ehfA04 } from "./ehfA04"` and one `ehfA04,` registration. Exact removal recovers the original full collection bytes. Entry / inverse SHA-256 `a14f3a3b18418fe99bc0bbc8a19e12417c50de4e479a9e7889a40501b3e09732` / `a14f3a3b18418fe99bc0bbc8a19e12417c50de4e479a9e7889a40501b3e09732`; final collection `2e9e63b6a2a42fb282e41ea8dbdf6ce79ccdd34628c9101ead47e86873ad6ddb`. Git diff against HEAD additionally contains accepted older work and is not the isolated A04 diff.

Final expected/observed persistent inventory **545**: original533 +report/article/ten PNGs =12 additions; compared with resume534,11 new files plus the authorized report update. Temporary cleanup COMPLETE: only the phase-created `.ehf-a04-tmp` directory was removed after verifying its resolved absolute workspace target, zero reparse points and closed preview/browser ports. Post-cleanup checks PASS:534 resume-entry hashes reconciled (532 protected unchanged; only collection/report authorized), all533 original-entry files reconciled, archive digest exact,545 persistent files,13 phase paths,11 additions relative to resume,10 evidence hashes/dimensions,22/18 records and50 sitemap URLs, exact recorded status, unchanged main/HEAD and empty index. No pre-existing file removed. Main/HEAD unchanged, empty index. No staged/committed/pushed/deployed work.

<details><summary>Captured HOLD-resolution / resume inventory —534 entries</summary>

| Path | Resume-entry SHA-256 |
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
| content/blogPosts.ts | a14f3a3b18418fe99bc0bbc8a19e12417c50de4e479a9e7889a40501b3e09732 |
| content/contractProduct.ts | 6c0218ff61fa233cab32f14ce312f370c11c3e1a7754a60811823e72ffaa703e |
| content/contractProductMedia.json | 9cf2d941d1c6ee752feefa07a4272dee18cca6b138db61083d96540e08943162 |
| content/contractProductVisuals.ts | fcec1f1e08cf64e830aa31aafbd13a5e4af29ab61466676a8ede3dc4ea2668bc |
| content/ehfA02.ts | 569ec575fb34c2e753e52eebf2465386d1b396824d50163dfd5873bf2168bb69 |
| content/ehfA03.ts | afb20c2a3caa936b6a83d4feb259d17d8b3db9ed395d863d067382bbfa3f46b8 |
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
| docs/growth-ehf-06a1e-published-content-regulatory-audit.md | 95cc4b80642b6b435f756812acd2a05459292fdd7e3332cfcce6039fac9e56f9 |
| docs/growth-ehf-06a1h2-regulatory-content-corrections.md | a6e40c6167e5e4b4798c7d4f3690bcbb821d857decc6e5b7a8a103c27d09be33 |
| docs/growth-ehf-06b3-a02-ehf-educational-article.md | bd1ca0821e7b64a8e7a9450c9771233beed03c224a0dad65387833cd34910219 |
| docs/growth-ehf-06b3-a02-evidence/A02-V01-1440.png | 3cff6c3eb5c1517997bb5b5d49b0d6b00a5e5f471604448a3991914fb0623a78 |
| docs/growth-ehf-06b3-a02-evidence/A02-V01-375.png | 173793d717178c13f1e8daf35c8384a751df3e75d8589bd01c795e8a19919cd6 |
| docs/growth-ehf-06b3-a02-evidence/A02-V02-1440.png | a5efffeaf66f6c7e913750afd9f96877017dd8abc4819c34ac80f29c6f9ea5b6 |
| docs/growth-ehf-06b3-a02-evidence/A02-V02-375.png | 27ace7fc0478c267795cf2a4618d21abb6afd3a82dcdc856ce6280f582d3909e |
| docs/growth-ehf-06b3-a02-evidence/article-1440.png | 507fca79c54b84c29f60ce96f6d30ee9a1bbeaa2a2293ef7cb5127f004c151d3 |
| docs/growth-ehf-06b3-a02-evidence/article-375.png | 1fb8c029976ae4d0e7548e1a69563d7af10ab8a78c80f48bdfd0fc313a1485a1 |
| docs/growth-ehf-06b3-a02-evidence/comparison-table-320.png | 565f9597d51f3fb837ddcc3d084f3c304a13025a57d03600856c0f733a0c1a98 |
| docs/growth-ehf-06b3-a02-evidence/opengraph.png | 9744a1693636c30548ac9d39ad763073dd8c19b99288c3e5f700adbb49a295a5 |
| docs/growth-ehf-06c3-a03-enk-as-article.md | 655403991987beb807c1461fc5c54bab8bd5186962d29a93afea3bb9998294c4 |
| docs/growth-ehf-06c3-a03-evidence/A03-V01-1440.png | 7616e8d3cb33462d8a82d42fbc04a77a157a60add900903968ad46a26721e5a2 |
| docs/growth-ehf-06c3-a03-evidence/A03-V01-320.png | 7c5c0fc160802a14d4126b301bf7590c3c636f0bc4cd1c220d6da85ab11bcd7e |
| docs/growth-ehf-06c3-a03-evidence/A03-V02-1440.png | 0c76f261ac236e894ebe0f590f67dc85d157d544ca9740b9101b71d9989edd72 |
| docs/growth-ehf-06c3-a03-evidence/A03-V02-375.png | 0097bc545fd461b6624ce96dc52f82a94e64706a8b9239e780477962c6694f71 |
| docs/growth-ehf-06c3-a03-evidence/A03-V03-1440.png | aeaf439f1a8001143af86cb03be26e6f31520b32efc92de664e7209a395d6d1e |
| docs/growth-ehf-06c3-a03-evidence/A03-V03-320.png | ef79a13a8af068af21268602980bffc12b50f4f9655b6f2f686fd9c77305783c |
| docs/growth-ehf-06c3-a03-evidence/article-1440.png | 7e0a87c94f3e96e5e7e25c3aa2c69f277497072e706256f0db2bfc08fa8c684a |
| docs/growth-ehf-06c3-a03-evidence/article-375.png | d19d56f0c83398b1d5e19d7fa4e32559ef5ca895afd46401e6688a8b98175074 |
| docs/growth-ehf-06c3-a03-evidence/opengraph.png | 20790dbf6f47e84834aa7a6e75e10244bd2521b48ba822787d8face463d909a2 |
| docs/growth-ehf-06d1b-live-serp-competitor-research.md | e2eaa401b00369630f90a82413a14bf160531d489d031696d7cc6ee975d19c2c |
| docs/growth-ehf-06d3-a04-pdf-comparison-article.md | 73ad27777e04ca1a24bd0cf16d7b5b4d401d1f01574b38801db2d93ac5cf2a4e |
| docs/growth-ehf-regulatory-baseline-v1.0.md | 085a8a8f7a858c5bc833a9f116b5e2cc72edc02f9979e2c92ec3723537198f3d |
| docs/growth-ehf-technical-roadmap-handover-v1.0.md | 06ef9001385dfa594de4dd6c06c1c8e3fc4099b63839d186bac7aca3d1a62ca6 |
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

</details>

Original533-entry inventory is retained verbatim in the archived HOLD report.

<details><summary>All103 unrelated original untracked files —unchanged</summary>

```text
docs/phase-7e-diagnostics/browser-accessibility.json
docs/phase-7e-diagnostics/route-link-seo.json
docs/phase-7e-diagnostics/verification.json
docs/phase-7h-tilbud-production-verification.md
docs/phase-8a-diagnostics/checks.json
docs/phase-8a-diagnostics/inventory.json
docs/phase-8f-faktura-production-verification.md
docs/phase-9c2-review/accessibility-results.json
docs/phase-9c2-review/accessibility-verification.json
docs/phase-9c2-review/asset-inventory.json
docs/phase-9c2-review/baseline.json
docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-1024.jpg
docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-1440.jpg
docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-390.jpg
docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-768.jpg
docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-1024.jpg
docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-1440.jpg
docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-390.jpg
docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-768.jpg
docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-1024.jpg
docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-1440.jpg
docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-390.jpg
docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-768.jpg
docs/phase-9c2-review/browser-results.json
docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-0.jpg
docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-1.jpg
docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-2.jpg
docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-3.jpg
docs/phase-9c2-review/detail-blogg-nar-trenger-du-kontrakt-1440-0.jpg
docs/phase-9c2-review/detail-blogg-tilbud-vs-kontrakt-1440-0.jpg
docs/phase-9c2-review/detail-hva-skal-en-kontrakt-inneholde-1440-0.jpg
docs/phase-9c2-review/detail-hva-skal-en-kontrakt-inneholde-1440-1.jpg
docs/phase-9c2-review/detail-kontrakt-eksempel-1440-0.jpg
docs/phase-9c2-review/detail-kontrakt-eksempel-1440-1.jpg
docs/phase-9c2-review/detail-kontrakt-eksempel-1440-2.jpg
docs/phase-9c2-review/detail-kontrakt-eksempel-1440-3.jpg
docs/phase-9c2-review/detail-kontrakt-handverker-1440-0.jpg
docs/phase-9c2-review/detail-kontrakt-handverker-1440-1.jpg
docs/phase-9c2-review/detail-kontrakt-handverker-1440-2.jpg
docs/phase-9c2-review/detail-kontrakt-handverker-1440-3.jpg
docs/phase-9c2-review/detail-kontrakt-handverker-1440-4.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-0.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-1.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-2.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-3.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-4.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-5.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-6.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-7.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-8.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-9.jpg
docs/phase-9c2-review/detail-kontrakt-mal-390-0.jpg
docs/phase-9c2-review/fakturaprogram-gratis-1440.jpg
docs/phase-9c2-review/fakturaprogram-gratis-390.jpg
docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-1024.jpg
docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-1440.jpg
docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-390.jpg
docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-768.jpg
docs/phase-9c2-review/kontrakt-eksempel-1024.jpg
docs/phase-9c2-review/kontrakt-eksempel-1440.jpg
docs/phase-9c2-review/kontrakt-eksempel-390.jpg
docs/phase-9c2-review/kontrakt-eksempel-768.jpg
docs/phase-9c2-review/kontrakt-handverker-1024.jpg
docs/phase-9c2-review/kontrakt-handverker-1440.jpg
docs/phase-9c2-review/kontrakt-handverker-390.jpg
docs/phase-9c2-review/kontrakt-handverker-768.jpg
docs/phase-9c2-review/kontrakt-mal-1024.jpg
docs/phase-9c2-review/kontrakt-mal-1440.jpg
docs/phase-9c2-review/kontrakt-mal-390-top.jpg
docs/phase-9c2-review/kontrakt-mal-390.jpg
docs/phase-9c2-review/kontrakt-mal-768.jpg
docs/phase-9c2-review/navigation-results.json
docs/phase-9c2-review/og-hva-skal-en-kontrakt-inneholde.png
docs/phase-9c2-review/og-kontrakt-eksempel.png
docs/phase-9c2-review/og-kontrakt-handverker.png
docs/phase-9c2-review/og-kontrakt-mal.png
docs/phase-9c2-review/opengraph-results.json
docs/phase-9c2-review/optimization-results.json
docs/phase-9c2-review/owner-review-desktop.jpg
docs/phase-9c2-review/owner-review-mobile-invoice.jpg
docs/phase-9c2-review/page-verification.json
docs/phase-9c2-review/removed-trial-derivatives.json
docs/phase-9c2-review/review-blogg-fra-tilbud-til-kontrakt-og-faktura.jpg
docs/phase-9c2-review/review-blogg-nar-trenger-du-kontrakt.jpg
docs/phase-9c2-review/review-blogg-tilbud-vs-kontrakt.jpg
docs/phase-9c2-review/review-hva-skal-en-kontrakt-inneholde.jpg
docs/phase-9c2-review/review-kontrakt-eksempel.jpg
docs/phase-9c2-review/review-kontrakt-handverker.jpg
docs/phase-9c2-review/review-kontrakt-mal.jpg
docs/phase-9c2-review/tilbud-mal-1440.jpg
docs/phase-9c2-review/tilbud-mal-390.jpg
docs/phase-9c2-review/timeliste-mal-1440.jpg
docs/phase-9c2-review/timeliste-mal-390.jpg
docs/phase-9c2-review/verification.json
public/images/product/kontrakt/optimized/jobbleder-contract-2-b2b-c732250ada84.webp
public/images/product/kontrakt/optimized/jobbleder-contract-2-hero-faee5c2ab7ef.webp
public/images/product/kontrakt/optimized/jobbleder-contract-2-invoice-mobile-5d4b1a2ab159.webp
public/images/product/kontrakt/optimized/jobbleder-contract-2-materials-9ff1040c096a.webp
public/images/product/kontrakt/optimized/jobbleder-contract-2-offer-action-e5744404ead6.webp
public/images/product/kontrakt/optimized/jobbleder-contract-2-offer-c9b47a50e629.webp
public/images/product/kontrakt/optimized/jobbleder-contract-2-payments-632b3a9f8bfa.webp
public/images/product/kontrakt/optimized/jobbleder-contract-2-pricing-0017bd7a2216.webp
scripts/review-contract-pages.mjs
```

</details>

## 23. Exact phase file manifest and final Git status

**13 phase files**; no shared runtime additions.

| Path | Action |
| --- | --- |
| content/blogPosts.ts | Modified: only A04 import/registration |
| content/ehfA04.ts | New approved article |
| docs/growth-ehf-06d3-a04-pdf-comparison-article.md | Existing HOLD report updated; new relative to original533 baseline |
| docs/growth-ehf-06d3-a04-evidence/A04-V01-1440.png | New actual local browser evidence |
| docs/growth-ehf-06d3-a04-evidence/A04-V01-320.png | New actual local browser evidence |
| docs/growth-ehf-06d3-a04-evidence/A04-V02A-1440.png | New actual local browser evidence |
| docs/growth-ehf-06d3-a04-evidence/A04-V02A-375.png | New actual local browser evidence |
| docs/growth-ehf-06d3-a04-evidence/A04-V02B-1440.png | New actual local browser evidence |
| docs/growth-ehf-06d3-a04-evidence/A04-V02B-375.png | New actual local browser evidence |
| docs/growth-ehf-06d3-a04-evidence/A04-V04-375.png | New actual local browser evidence |
| docs/growth-ehf-06d3-a04-evidence/article-1440.png | New actual local browser evidence |
| docs/growth-ehf-06d3-a04-evidence/article-375.png | New actual local browser evidence |
| docs/growth-ehf-06d3-a04-evidence/opengraph.png | New actual local browser evidence |

Final Git state: main, HEAD `02d2e2e7459e5e12e540177d36f19a069b4dc601`, **3 modified tracked /143 untracked /empty index**. Two other modified tracked files are pre-existing accepted renderer/CSS work, byte-identical to entry. All132 pre-resume untracked files preserved (report updated as authorized);11 additional new files. Exclude all103 unrelated paths from any future release commit. No staging performed.

```text
 M app/blogg/[slug]/page.tsx
 M components/blog/blogProductExample.module.css
 M content/blogPosts.ts
?? components/blog/ProcessDiagram.tsx
?? components/blog/processDiagram.module.css
?? content/ehfA02.ts
?? content/ehfA03.ts
?? content/ehfA04.ts
?? docs/growth-ehf-06a1e-published-content-regulatory-audit.md
?? docs/growth-ehf-06a1h2-regulatory-content-corrections.md
?? docs/growth-ehf-06b3-a02-ehf-educational-article.md
?? docs/growth-ehf-06b3-a02-evidence/A02-V01-1440.png
?? docs/growth-ehf-06b3-a02-evidence/A02-V01-375.png
?? docs/growth-ehf-06b3-a02-evidence/A02-V02-1440.png
?? docs/growth-ehf-06b3-a02-evidence/A02-V02-375.png
?? docs/growth-ehf-06b3-a02-evidence/article-1440.png
?? docs/growth-ehf-06b3-a02-evidence/article-375.png
?? docs/growth-ehf-06b3-a02-evidence/comparison-table-320.png
?? docs/growth-ehf-06b3-a02-evidence/opengraph.png
?? docs/growth-ehf-06c3-a03-enk-as-article.md
?? docs/growth-ehf-06c3-a03-evidence/A03-V01-1440.png
?? docs/growth-ehf-06c3-a03-evidence/A03-V01-320.png
?? docs/growth-ehf-06c3-a03-evidence/A03-V02-1440.png
?? docs/growth-ehf-06c3-a03-evidence/A03-V02-375.png
?? docs/growth-ehf-06c3-a03-evidence/A03-V03-1440.png
?? docs/growth-ehf-06c3-a03-evidence/A03-V03-320.png
?? docs/growth-ehf-06c3-a03-evidence/article-1440.png
?? docs/growth-ehf-06c3-a03-evidence/article-375.png
?? docs/growth-ehf-06c3-a03-evidence/opengraph.png
?? docs/growth-ehf-06d1b-live-serp-competitor-research.md
?? docs/growth-ehf-06d3-a04-evidence/A04-V01-1440.png
?? docs/growth-ehf-06d3-a04-evidence/A04-V01-320.png
?? docs/growth-ehf-06d3-a04-evidence/A04-V02A-1440.png
?? docs/growth-ehf-06d3-a04-evidence/A04-V02A-375.png
?? docs/growth-ehf-06d3-a04-evidence/A04-V02B-1440.png
?? docs/growth-ehf-06d3-a04-evidence/A04-V02B-375.png
?? docs/growth-ehf-06d3-a04-evidence/A04-V04-375.png
?? docs/growth-ehf-06d3-a04-evidence/article-1440.png
?? docs/growth-ehf-06d3-a04-evidence/article-375.png
?? docs/growth-ehf-06d3-a04-evidence/opengraph.png
?? docs/growth-ehf-06d3-a04-pdf-comparison-article.md
?? docs/growth-ehf-regulatory-baseline-v1.0.md
?? docs/growth-ehf-technical-roadmap-handover-v1.0.md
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

## 24. Limitations, unresolved questions and release conditions

No remaining local implementation acceptance blocker. RB-OQ-001–005 remain OPEN; source observations do not resolve service-specific/individual exception or historical schema evidence questions. No legal certification, authenticated App/EHF sending/receiving/attachments/status feature test, production indexing/edge test, full accessibility certification or launch/pricing commitment. Product claims were verified against accepted marketing content only. Adobe direct403 remains recorded; alternate public reader success is distinct. Publication date remains provisional and must be reconciled at owner-authorized R05.

### GROWTH.EHF.08 — Article structured-data consistency review

Potential scope: Article url; mainEntityOfPage; canonical consistency; Open Graph URL consistency; existing article schema completeness; site-wide structured-data consistency; regression implications of shared renderer enhancements.

**CANDIDATE — DEFERRED — NOT AUTHORIZED FOR IMPLEMENTATION**

The current absence of explicit Article url is accepted under the amendment. No shared enhancement, optional field or article-specific exception implemented; GROWTH.EHF.08 not begun.

**GROWTH.EHF.06D.3 — A04 IMPLEMENTATION COMPLETE — READY FOR OWNER REVIEW**

**RELEASE R05 — HOLD.** No stage, commit, push, deployment, indexing request, A05 or subsequent phase. Await owner review.

<details><summary>Historical HOLD report retained verbatim — superseded only as documented above</summary>

Original HOLD report SHA-256: `73ad27777e04ca1a24bd0cf16d7b5b4d401d1f01574b38801db2d93ac5cf2a4e`. Its prior NOT RUN results and rejected proposal describe that earlier stop; they are not current instructions or final acceptance results.

<!-- HOLD-ARCHIVE-BEGIN -->
````markdown
# GROWTH.EHF.06D.3 — A04 Implementation & Verification

Prepared 4 December 2026 (Europe/Berlin). **Halted during architecture preflight; no runtime implementation.**

## 1. Executive summary

**HOLD — RUNTIME SCOPE AUTHORIZATION REQUIRED**

The expected repository baseline matches. A04 has not been created or registered. The explicit Article structured-data URL acceptance requirement cannot be supplied through the existing BlogPost model and renderer within the two-file registration/content scope. The shared Article JSON-LD has no `url`, `mainEntityOfPage` or `@id`, and its fields are fixed by the shared renderer. The canonical URL is generated separately; it does not add an Article JSON-LD URL property.

Owner instructions §7 require stopping before shared renderer/type changes. That stop condition was followed. This report records the exact blocker, a concrete optional-field proposal and checks actually performed. No regulatory or implementation acceptance gate is marked passed merely because earlier phases passed. **RELEASE R05 — HOLD.**

## 2. Phase scope and authorization

Owner attachment: GROWTH.EHF.06D.3, `C:\Users\ddlas\.codex\attachments\eaa9190d-b646-4c0a-87f6-db32cb464245\Pasted text.txt`. Intended implementation was new `content/ehfA04.ts` and one import/registration in `content/blogPosts.ts`, reusing existing content blocks. Shared renderer/component/CSS/type extensions are expressly outside authorization.

Controlling stop text (§7): “If implementation requires any shared renderer, component, CSS or type-system modification beyond this scope, stop and return: HOLD — RUNTIME SCOPE AUTHORIZATION REQUIRED.” §11 additionally requests correct Article structured data, one applicable Article JSON-LD record, and “Correct author, publisher, headline and article URL.”

This report treats that URL requirement as applying to the Article identity in structured data, in addition to the separately specified canonical URL. No assertion is made that Schema.org universally requires a URL or that the existing schema is invalid; the blocker is the explicit new acceptance requirement combined with the scope restriction. Owner authorization can either extend the runtime scope or explicitly accept the current Article shape and separate canonical URL. No independent relaxation was made.

## 3. Repository preflight

| Check | Actual result |
| --- | --- |
| Branch | main |
| HEAD | 02d2e2e7459e5e12e540177d36f19a069b4dc601 |
| Modified tracked | 3 |
| Untracked | 131 |
| Git index | Empty staged diff |
| Captured tracked/nonignored entry files | 533 |
| Protected unrelated original untracked | 103 |
| Articles | 21 |
| SEO landings | 18 |
| Categories | 5 |
| Fixed sitemap routes | 5 |
| Existing unique local sitemap URLs | 49 |
| Numeric ID 22 / EHF-A04 / proposed slug | Available, no collision |

PASS: expected entry state matched. SHA-256 inventory captured using NUL-delimited Git paths before the temporary directory was created. No destructive Git reconciliation used. Counts were read from the actual TypeScript collections and existing generated local production sitemap, not assumed from previous reports.

## 4. Controlling documents

| Protected document | Entry SHA-256, verified unchanged |
| --- | --- |
| docs/growth-ehf-regulatory-baseline-v1.0.md | 085a8a8f7a858c5bc833a9f116b5e2cc72edc02f9979e2c92ec3723537198f3d |
| docs/growth-ehf-technical-roadmap-handover-v1.0.md | 06ef9001385dfa594de4dd6c06c1c8e3fc4099b63839d186bac7aca3d1a62ca6 |
| docs/growth-ehf-06a1e-published-content-regulatory-audit.md | 95cc4b80642b6b435f756812acd2a05459292fdd7e3332cfcce6039fac9e56f9 |
| docs/growth-ehf-06a1h2-regulatory-content-corrections.md | a6e40c6167e5e4b4798c7d4f3690bcbb821d857decc6e5b7a8a103c27d09be33 |
| docs/growth-ehf-06b3-a02-ehf-educational-article.md | bd1ca0821e7b64a8e7a9450c9771233beed03c224a0dad65387833cd34910219 |
| docs/growth-ehf-06c3-a03-enk-as-article.md | 655403991987beb807c1461fc5c54bab8bd5186962d29a93afea3bb9998294c4 |
| docs/growth-ehf-06d1b-live-serp-competitor-research.md | e2eaa401b00369630f90a82413a14bf160531d489d031696d7cc6ee975d19c2c |

Existing accepted context remains controlling. This halted attempt did not conduct a new complete regulatory reread/research cycle. All seven documents and their prior limitations are preserved byte-identically. Regulatory Baseline v1.0, RB-OQ-001–005 and technical-roadmap candidate statuses were not amended.

## 5. Regulatory source retrieval results

**NOT RUN in this attempt.** Architecture preflight exposed the explicit runtime stop condition before any runtime write, so fresh LEG-001–007, TECH-001–005, public-procurement guidance and OCR technical-source retrieval were not started. No current retrieval timestamps, HTTP results or new source fingerprints are fabricated. Earlier source observations in the protected A04 research report remain historical evidence; they are not relabeled as fresh verification for this implementation gate.

## 6. Claim-to-source evidence matrix

| Required claim | This attempt |
| --- | --- |
| A04-R01 — Structured invoice / ordinary PDF | NOT VERIFIED afresh |
| A04-R02 — EHF standardized data | NOT VERIFIED afresh |
| A04-R03 — PDF text extraction/OCR/interpretation | NOT VERIFIED afresh |
| A04-R04 — Continued PDF use | NOT VERIFIED afresh |
| A04-R05 — B2B sending scope/dates | NOT VERIFIED afresh |
| A04-R06 — ELMA / approved SMP qualification | NOT VERIFIED afresh |
| A04-R07 — Alternate formats / agreement | NOT VERIFIED afresh |
| A04-R08 — Consumers | NOT VERIFIED afresh |
| A04-R09 — Supporting documents / constrained attachments | NOT VERIFIED afresh |
| A04-R10 — Required structured invoice data | NOT VERIFIED afresh |
| A04-R11 — Visualization / original-format retention | NOT VERIFIED afresh |
| A04-R12 — Delivery / acceptance / payment | NOT VERIFIED afresh |
| A04-R13 — Municipality / public procurement | NOT VERIFIED afresh |
| A04-R14 — Current marketing product capabilities | NOT VERIFIED afresh; no App access |

No editorial contradiction or regulatory conclusion is inferred from these NOT VERIFIED statuses. They reflect halted work, not source failure.

## 7. Regulatory gate assessment

**NOT COMPLETED.** No runtime implementation may proceed on the basis of this report alone. If the runtime scope is authorized, the required fresh substantive source gate must still be completed before creating/registering A04. No TLS verification bypass or retrieval attempt occurred in this halted attempt.

## 8. Article implementation architecture

**BLOCKED — concrete evidence.**

- `app/blogg/[slug]/page.tsx:45` builds the canonical URL in generateMetadata.
- `app/blogg/[slug]/page.tsx:117` starts the fixed Article JSON-LD object. Its actual property list is "@context", "@type", headline, description, datePublished, author, publisher. No Article URL/identity property is present.
- `content/blogPosts.ts:39` defines BlogPost. No existing optional structured-data URL property or custom-schema block is available. Article body blocks cannot alter the separately generated Article object.
- The existing generated A03 production HTML was inspected read-only. It contains exactly one Article record, with the same fields and no `url`, `mainEntityOfPage` or `@id`. This corroborates the source inspection; it is not an A04 browser test.

A content-specific rendering branch, HTML/script injection through prose, a second Article record or other workaround would violate the requested shared behavior or exact-single-record rule. None was attempted.

### Concrete minimal proposal — NOT APPLIED

A generic optional URL field would preserve every existing article’s output while allowing A04 to meet the URL requirement:

```ts
// content/blogPosts.ts — optional addition to BlogPost (requires authorization)
articleUrl?: string

// app/blogg/[slug]/page.tsx — inside the existing Article JSON.stringify object
...(post.articleUrl ? { url: post.articleUrl } : {}),

// content/ehfA04.ts — only the new article opts in
articleUrl: siteUrl("/blogg/ehf-eller-pdf-faktura"),
```

The new content file would import the existing siteUrl helper. Existing records would omit the optional property, producing unchanged Article schema. This is a proposed scope amendment, not permission to implement. It requires explicit authorization for the optional BlogPost field and shared renderer support in addition to the original A04 import/registration. An alternative owner decision is to accept the existing schema shape and verify the Article’s page URL solely through the already supported canonical metadata.

## 9. Exact article metadata

**SPECIFICATION ONLY — NOT IMPLEMENTED.**

| Field | Approved requested value |
| --- | --- |
| Content ID / collection ID | EHF-A04 / 22 (available) |
| Slug | ehf-eller-pdf-faktura |
| H1 | EHF eller PDF-faktura – hva er forskjellen? |
| Meta title | EHF eller PDF-faktura? Se forskjellene |
| Meta description | Hva er forskjellen på EHF og PDF-faktura? Se hvordan formatene fungerer, når de kan brukes, og hva elektronisk fakturering betyr for bedriften din. |
| Summary | Lær forskjellen mellom EHF og PDF-faktura, hvordan fakturadata behandles, og når du kan bruke de ulike formatene i bedriften din. |
| Category / author / language | Faktura / Jobbleder / Norsk Bokmål |
| Planned canonical | https://www.jobbleder.no/blogg/ehf-eller-pdf-faktura |
| Provisional date | Not assigned: article file not created |

Final publication date remains a separate R05 reconciliation requirement. No local implementation date was represented as a publication date.

## 10. Editorial fidelity verification

**NOT RUN / NOT IMPLEMENTED.** Approved article was not rewritten, shortened, registered or rendered. Seven summary items, eight table rows, two four-node diagrams, five supporting-document examples, four tradesperson examples, three independent lifecycle definitions, seven preparation items, eight FAQs, six source labels, legal disclaimer and both CTAs remain the owner’s specification. No claim of implemented fidelity. Existing A01/A02/A03 source bytes remain unchanged, including accepted transitional-rule wording.

## 11. Editorial and rendered word counts

**NOT RUN.** No implemented article exists and no rendered A04 word count is available. No number is invented or inherited from A03. Counts will need to be computed from the approved source and actual rendered A04 after the blocker is resolved and implementation authorized.

## 12. Visual component implementation

**NOT IMPLEMENTED.** Existing scrollable table and ProcessDiagram appear suitable for the approved V01/V02A/V02B content. Four examples and independent lifecycle definitions must remain ordinary content without sequential arrows or product status indicators. This static feasibility observation is not responsive visual acceptance. No shared component/style/type workaround or fictional EHF screenshot was created.

## 13. Internal linking verification

**NOT RUN for A04.** Seven approved links, their exact anchors/placements, existing APPLICATION_URL and deferred A05 destination remain specification only. No new href, placeholder, inbound cluster link or supplementary public prose was introduced. No production registration/login/generator operation was called.

## 14. Official source-link verification

**NOT RUN.** The six approved public source labels were not converted into runtime links; no public source list was expanded. Their final exact destinations must be freshly verified through the required source gate before implementation. Existing source links are preserved through byte-identical file integrity, not claimed newly exercised.

## 15. SEO and structured-data verification

**BLOCKED.** Static AST inspection verified the missing Article URL capability described in §8, corroborated against existing generated A03 HTML. A04 HTTP status, canonical, title/description, index/follow, language, OG image, eight FAQs, author/publisher/headline, breadcrumbs, category and listing behavior are **NOT RUN** because A04 was not implemented. No FAQPage or global metadata/schema change was introduced.

## 16. Sitemap and content inventory

Actual unchanged inventory: **21 articles + 18 SEO landings + 5 categories + 5 fixed routes = 49 unique sitemap URLs** in existing generated output. A04 is not registered; no A04 sitemap entry. Requested post-implementation values (22 articles / 50 URLs) were not reached or reported as achieved.

## 17. Responsive browser verification

**NOT RUN** at 320,375,768,1024,1440px. No A04 local page was created and no browser/preview process started. No claims about wrapping, clipping, footer, runtime exceptions or hydration are made for an unimplemented article.

## 18. Keyboard and accessibility observations

**NOT RUN.** A04 editorial/source links, table focus/scrolling and primary/secondary CTA behavior have not been tested. Reuse feasibility does not constitute a focus test, screen-reader review or accessibility certification.

## 19. Existing-content regression verification

No before/after A04 rendering comparison was run because no runtime mutation occurred. **All 533 existing file hashes match**, covering all 21 article records, 18 SEO landing records, A01 corrections, A02/A03 content/visuals/evidence, metadata, shared rendering, product disclaimers, source links, protected PDFs and generator configuration. Collection bytes are unchanged; there is no new record to remove. The protected external timelist-generator endpoint was not called. Derived listings/recommendations remain unchanged.

## 20. Build and static verification

| Check / command | Actual status |
| --- | --- |
| Read-only TypeScript collection loading and ID check | PASS; diagnostic command exit 0; 21/18/5 counts, ID22 available. |
| TypeScript AST inspection of Article JSON-LD | PASS as blocker evidence; diagnostic exit 0. |
| Existing generated A03 HTML / sitemap inspection | PASS as baseline evidence; one Article without URL, 49 sitemap entries. |
| ESLint | NOT RUN; halted before runtime changes. |
| Project TypeScript typecheck | NOT RUN; diagnostic transpilation is not presented as full typecheck. |
| Production build | NOT RUN; inspected pre-existing local output only. |
| git diff --check | PASS, exit 0 during final verification; existing LF/CRLF warnings only. |

No new runtime/build warning was observed because no new build ran. Existing tracked working-tree modifications predate this task. Any existing line-ending warnings from Git are not new source changes and were not fixed. No dependencies or configuration modified.

## 21. Visual evidence inventory

**No A04 evidence PNGs created.** All ten preferred screenshots and generated OG image verification remain NOT RUN. No empty evidence directory or fabricated screenshot retained. Previously accepted A02/A03 PNGs are unchanged and are not relabeled as A04 evidence.

## 22. Repository integrity assessment

All **533/533 phase-entry files** remain byte-identical, including `content/blogPosts.ts`; unlike a completed implementation there is no registration exception. All 103 unrelated original untracked files and all controlling/accepted files are protected by this comparison. Branch main, HEAD 02d2e2e7459e5e12e540177d36f19a069b4dc601, staged diff empty.

Final persistent file count is **534**, not the completed-phase expectation 545: only this report was added, while the article content file and ten evidence PNGs were not created. Final untracked count is **132**, not 143, for the same reason. No discrepancy is hidden as success. Temporary diagnostics and attachment copy were removed after results preservation, after checking the resolved absolute workspace target and absence of reparse points. Post-cleanup verification PASS: all 533 original hashes equal, 534 total persistent files, only this report new, actual recorded Git status equal, unchanged main/HEAD and empty index.

<details><summary>Captured phase-entry SHA-256 inventory — all 533 compared equal</summary>

| Path | SHA-256 |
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
| content/blogPosts.ts | a14f3a3b18418fe99bc0bbc8a19e12417c50de4e479a9e7889a40501b3e09732 |
| content/contractProduct.ts | 6c0218ff61fa233cab32f14ce312f370c11c3e1a7754a60811823e72ffaa703e |
| content/contractProductMedia.json | 9cf2d941d1c6ee752feefa07a4272dee18cca6b138db61083d96540e08943162 |
| content/contractProductVisuals.ts | fcec1f1e08cf64e830aa31aafbd13a5e4af29ab61466676a8ede3dc4ea2668bc |
| content/ehfA02.ts | 569ec575fb34c2e753e52eebf2465386d1b396824d50163dfd5873bf2168bb69 |
| content/ehfA03.ts | afb20c2a3caa936b6a83d4feb259d17d8b3db9ed395d863d067382bbfa3f46b8 |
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
| docs/growth-ehf-06a1e-published-content-regulatory-audit.md | 95cc4b80642b6b435f756812acd2a05459292fdd7e3332cfcce6039fac9e56f9 |
| docs/growth-ehf-06a1h2-regulatory-content-corrections.md | a6e40c6167e5e4b4798c7d4f3690bcbb821d857decc6e5b7a8a103c27d09be33 |
| docs/growth-ehf-06b3-a02-ehf-educational-article.md | bd1ca0821e7b64a8e7a9450c9771233beed03c224a0dad65387833cd34910219 |
| docs/growth-ehf-06b3-a02-evidence/A02-V01-1440.png | 3cff6c3eb5c1517997bb5b5d49b0d6b00a5e5f471604448a3991914fb0623a78 |
| docs/growth-ehf-06b3-a02-evidence/A02-V01-375.png | 173793d717178c13f1e8daf35c8384a751df3e75d8589bd01c795e8a19919cd6 |
| docs/growth-ehf-06b3-a02-evidence/A02-V02-1440.png | a5efffeaf66f6c7e913750afd9f96877017dd8abc4819c34ac80f29c6f9ea5b6 |
| docs/growth-ehf-06b3-a02-evidence/A02-V02-375.png | 27ace7fc0478c267795cf2a4618d21abb6afd3a82dcdc856ce6280f582d3909e |
| docs/growth-ehf-06b3-a02-evidence/article-1440.png | 507fca79c54b84c29f60ce96f6d30ee9a1bbeaa2a2293ef7cb5127f004c151d3 |
| docs/growth-ehf-06b3-a02-evidence/article-375.png | 1fb8c029976ae4d0e7548e1a69563d7af10ab8a78c80f48bdfd0fc313a1485a1 |
| docs/growth-ehf-06b3-a02-evidence/comparison-table-320.png | 565f9597d51f3fb837ddcc3d084f3c304a13025a57d03600856c0f733a0c1a98 |
| docs/growth-ehf-06b3-a02-evidence/opengraph.png | 9744a1693636c30548ac9d39ad763073dd8c19b99288c3e5f700adbb49a295a5 |
| docs/growth-ehf-06c3-a03-enk-as-article.md | 655403991987beb807c1461fc5c54bab8bd5186962d29a93afea3bb9998294c4 |
| docs/growth-ehf-06c3-a03-evidence/A03-V01-1440.png | 7616e8d3cb33462d8a82d42fbc04a77a157a60add900903968ad46a26721e5a2 |
| docs/growth-ehf-06c3-a03-evidence/A03-V01-320.png | 7c5c0fc160802a14d4126b301bf7590c3c636f0bc4cd1c220d6da85ab11bcd7e |
| docs/growth-ehf-06c3-a03-evidence/A03-V02-1440.png | 0c76f261ac236e894ebe0f590f67dc85d157d544ca9740b9101b71d9989edd72 |
| docs/growth-ehf-06c3-a03-evidence/A03-V02-375.png | 0097bc545fd461b6624ce96dc52f82a94e64706a8b9239e780477962c6694f71 |
| docs/growth-ehf-06c3-a03-evidence/A03-V03-1440.png | aeaf439f1a8001143af86cb03be26e6f31520b32efc92de664e7209a395d6d1e |
| docs/growth-ehf-06c3-a03-evidence/A03-V03-320.png | ef79a13a8af068af21268602980bffc12b50f4f9655b6f2f686fd9c77305783c |
| docs/growth-ehf-06c3-a03-evidence/article-1440.png | 7e0a87c94f3e96e5e7e25c3aa2c69f277497072e706256f0db2bfc08fa8c684a |
| docs/growth-ehf-06c3-a03-evidence/article-375.png | d19d56f0c83398b1d5e19d7fa4e32559ef5ca895afd46401e6688a8b98175074 |
| docs/growth-ehf-06c3-a03-evidence/opengraph.png | 20790dbf6f47e84834aa7a6e75e10244bd2521b48ba822787d8face463d909a2 |
| docs/growth-ehf-06d1b-live-serp-competitor-research.md | e2eaa401b00369630f90a82413a14bf160531d489d031696d7cc6ee975d19c2c |
| docs/growth-ehf-regulatory-baseline-v1.0.md | 085a8a8f7a858c5bc833a9f116b5e2cc72edc02f9979e2c92ec3723537198f3d |
| docs/growth-ehf-technical-roadmap-handover-v1.0.md | 06ef9001385dfa594de4dd6c06c1c8e3fc4099b63839d186bac7aca3d1a62ca6 |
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

</details>

<details><summary>103 unrelated original untracked paths — unchanged</summary>

```text
docs/phase-7e-diagnostics/browser-accessibility.json
docs/phase-7e-diagnostics/route-link-seo.json
docs/phase-7e-diagnostics/verification.json
docs/phase-7h-tilbud-production-verification.md
docs/phase-8a-diagnostics/checks.json
docs/phase-8a-diagnostics/inventory.json
docs/phase-8f-faktura-production-verification.md
docs/phase-9c2-review/accessibility-results.json
docs/phase-9c2-review/accessibility-verification.json
docs/phase-9c2-review/asset-inventory.json
docs/phase-9c2-review/baseline.json
docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-1024.jpg
docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-1440.jpg
docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-390.jpg
docs/phase-9c2-review/blogg-fra-tilbud-til-kontrakt-og-faktura-768.jpg
docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-1024.jpg
docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-1440.jpg
docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-390.jpg
docs/phase-9c2-review/blogg-nar-trenger-du-kontrakt-768.jpg
docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-1024.jpg
docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-1440.jpg
docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-390.jpg
docs/phase-9c2-review/blogg-tilbud-vs-kontrakt-768.jpg
docs/phase-9c2-review/browser-results.json
docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-0.jpg
docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-1.jpg
docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-2.jpg
docs/phase-9c2-review/detail-blogg-fra-tilbud-til-kontrakt-og-faktura-1440-3.jpg
docs/phase-9c2-review/detail-blogg-nar-trenger-du-kontrakt-1440-0.jpg
docs/phase-9c2-review/detail-blogg-tilbud-vs-kontrakt-1440-0.jpg
docs/phase-9c2-review/detail-hva-skal-en-kontrakt-inneholde-1440-0.jpg
docs/phase-9c2-review/detail-hva-skal-en-kontrakt-inneholde-1440-1.jpg
docs/phase-9c2-review/detail-kontrakt-eksempel-1440-0.jpg
docs/phase-9c2-review/detail-kontrakt-eksempel-1440-1.jpg
docs/phase-9c2-review/detail-kontrakt-eksempel-1440-2.jpg
docs/phase-9c2-review/detail-kontrakt-eksempel-1440-3.jpg
docs/phase-9c2-review/detail-kontrakt-handverker-1440-0.jpg
docs/phase-9c2-review/detail-kontrakt-handverker-1440-1.jpg
docs/phase-9c2-review/detail-kontrakt-handverker-1440-2.jpg
docs/phase-9c2-review/detail-kontrakt-handverker-1440-3.jpg
docs/phase-9c2-review/detail-kontrakt-handverker-1440-4.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-0.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-1.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-2.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-3.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-4.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-5.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-6.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-7.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-8.jpg
docs/phase-9c2-review/detail-kontrakt-mal-1440-9.jpg
docs/phase-9c2-review/detail-kontrakt-mal-390-0.jpg
docs/phase-9c2-review/fakturaprogram-gratis-1440.jpg
docs/phase-9c2-review/fakturaprogram-gratis-390.jpg
docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-1024.jpg
docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-1440.jpg
docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-390.jpg
docs/phase-9c2-review/hva-skal-en-kontrakt-inneholde-768.jpg
docs/phase-9c2-review/kontrakt-eksempel-1024.jpg
docs/phase-9c2-review/kontrakt-eksempel-1440.jpg
docs/phase-9c2-review/kontrakt-eksempel-390.jpg
docs/phase-9c2-review/kontrakt-eksempel-768.jpg
docs/phase-9c2-review/kontrakt-handverker-1024.jpg
docs/phase-9c2-review/kontrakt-handverker-1440.jpg
docs/phase-9c2-review/kontrakt-handverker-390.jpg
docs/phase-9c2-review/kontrakt-handverker-768.jpg
docs/phase-9c2-review/kontrakt-mal-1024.jpg
docs/phase-9c2-review/kontrakt-mal-1440.jpg
docs/phase-9c2-review/kontrakt-mal-390-top.jpg
docs/phase-9c2-review/kontrakt-mal-390.jpg
docs/phase-9c2-review/kontrakt-mal-768.jpg
docs/phase-9c2-review/navigation-results.json
docs/phase-9c2-review/og-hva-skal-en-kontrakt-inneholde.png
docs/phase-9c2-review/og-kontrakt-eksempel.png
docs/phase-9c2-review/og-kontrakt-handverker.png
docs/phase-9c2-review/og-kontrakt-mal.png
docs/phase-9c2-review/opengraph-results.json
docs/phase-9c2-review/optimization-results.json
docs/phase-9c2-review/owner-review-desktop.jpg
docs/phase-9c2-review/owner-review-mobile-invoice.jpg
docs/phase-9c2-review/page-verification.json
docs/phase-9c2-review/removed-trial-derivatives.json
docs/phase-9c2-review/review-blogg-fra-tilbud-til-kontrakt-og-faktura.jpg
docs/phase-9c2-review/review-blogg-nar-trenger-du-kontrakt.jpg
docs/phase-9c2-review/review-blogg-tilbud-vs-kontrakt.jpg
docs/phase-9c2-review/review-hva-skal-en-kontrakt-inneholde.jpg
docs/phase-9c2-review/review-kontrakt-eksempel.jpg
docs/phase-9c2-review/review-kontrakt-handverker.jpg
docs/phase-9c2-review/review-kontrakt-mal.jpg
docs/phase-9c2-review/tilbud-mal-1440.jpg
docs/phase-9c2-review/tilbud-mal-390.jpg
docs/phase-9c2-review/timeliste-mal-1440.jpg
docs/phase-9c2-review/timeliste-mal-390.jpg
docs/phase-9c2-review/verification.json
public/images/product/kontrakt/optimized/jobbleder-contract-2-b2b-c732250ada84.webp
public/images/product/kontrakt/optimized/jobbleder-contract-2-hero-faee5c2ab7ef.webp
public/images/product/kontrakt/optimized/jobbleder-contract-2-invoice-mobile-5d4b1a2ab159.webp
public/images/product/kontrakt/optimized/jobbleder-contract-2-materials-9ff1040c096a.webp
public/images/product/kontrakt/optimized/jobbleder-contract-2-offer-action-e5744404ead6.webp
public/images/product/kontrakt/optimized/jobbleder-contract-2-offer-c9b47a50e629.webp
public/images/product/kontrakt/optimized/jobbleder-contract-2-payments-632b3a9f8bfa.webp
public/images/product/kontrakt/optimized/jobbleder-contract-2-pricing-0017bd7a2216.webp
scripts/review-contract-pages.mjs
```

</details>

## 23. Exact phase file manifest and final Git status

Only phase addition:

| Path | Actual action |
| --- | --- |
| docs/growth-ehf-06d3-a04-pdf-comparison-article.md | New HOLD / implementation-blocker report |

No modified existing file in this phase. No `content/ehfA04.ts`; no A04 registration; no A04 evidence. Final status after temporary cleanup: **3 pre-existing modified tracked files, 132 untracked, empty index**. Main and HEAD unchanged. Full status:

```text
 M app/blogg/[slug]/page.tsx
 M components/blog/blogProductExample.module.css
 M content/blogPosts.ts
?? components/blog/ProcessDiagram.tsx
?? components/blog/processDiagram.module.css
?? content/ehfA02.ts
?? content/ehfA03.ts
?? docs/growth-ehf-06a1e-published-content-regulatory-audit.md
?? docs/growth-ehf-06a1h2-regulatory-content-corrections.md
?? docs/growth-ehf-06b3-a02-ehf-educational-article.md
?? docs/growth-ehf-06b3-a02-evidence/A02-V01-1440.png
?? docs/growth-ehf-06b3-a02-evidence/A02-V01-375.png
?? docs/growth-ehf-06b3-a02-evidence/A02-V02-1440.png
?? docs/growth-ehf-06b3-a02-evidence/A02-V02-375.png
?? docs/growth-ehf-06b3-a02-evidence/article-1440.png
?? docs/growth-ehf-06b3-a02-evidence/article-375.png
?? docs/growth-ehf-06b3-a02-evidence/comparison-table-320.png
?? docs/growth-ehf-06b3-a02-evidence/opengraph.png
?? docs/growth-ehf-06c3-a03-enk-as-article.md
?? docs/growth-ehf-06c3-a03-evidence/A03-V01-1440.png
?? docs/growth-ehf-06c3-a03-evidence/A03-V01-320.png
?? docs/growth-ehf-06c3-a03-evidence/A03-V02-1440.png
?? docs/growth-ehf-06c3-a03-evidence/A03-V02-375.png
?? docs/growth-ehf-06c3-a03-evidence/A03-V03-1440.png
?? docs/growth-ehf-06c3-a03-evidence/A03-V03-320.png
?? docs/growth-ehf-06c3-a03-evidence/article-1440.png
?? docs/growth-ehf-06c3-a03-evidence/article-375.png
?? docs/growth-ehf-06c3-a03-evidence/opengraph.png
?? docs/growth-ehf-06d1b-live-serp-competitor-research.md
?? docs/growth-ehf-regulatory-baseline-v1.0.md
?? docs/growth-ehf-technical-roadmap-handover-v1.0.md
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
?? docs/growth-ehf-06d3-a04-pdf-comparison-article.md
```

## 24. Limitations, unresolved questions and release conditions

**HOLD — RUNTIME SCOPE AUTHORIZATION REQUIRED**

Owner decision needed: authorize the concrete generic optional Article URL field and shared renderer support in §8, preserving all existing article schema outputs; or explicitly accept the current Article schema shape and separate canonical URL for this phase. Neither decision has been assumed.

Fresh regulatory verification, implementation, editorial/word-count checks, browser/keyboard/regression validation, build and visual evidence remain outstanding. RB-OQ-001–005 and all technical-roadmap candidate statuses remain unchanged. No implication of legal certification, current Jobbleder EHF sending/attachments/status tracking, future pricing, release date or compliance guarantee.

No staging, commit, push, deployment, indexing request, App/backend/infrastructure access/change, A05 or later phase. **RELEASE R05 — HOLD.** Stop for owner review.

````
<!-- HOLD-ARCHIVE-END -->

</details>
