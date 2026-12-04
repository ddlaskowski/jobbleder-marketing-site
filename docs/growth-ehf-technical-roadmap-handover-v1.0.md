# Jobbleder EHF — Technical Roadmap Handover v1.0

## 1. Document Control

| Field | Record |
| --- | --- |
| Version / document status | 1.0 — READY FOR OWNER REVIEW |
| Phase | GROWTH.EHF.06A.1G — documentation-only handover |
| Preparation date | 4 December 2026 — Europe/Berlin |
| Regulatory evidence observation date | 3 December 2026; inherited source retrieval timestamps retained in §15 |
| Controlling internal source | [Jobbleder EHF Regulatory Baseline v1.0](growth-ehf-regulatory-baseline-v1.0.md), owner accepted in the 06A.1G authorization |
| Supporting evidence | [Accepted regulatory audit](growth-ehf-06a1e-published-content-regulatory-audit.md), especially §§4–7,12,16,20,23 |
| Audience | Owner, architect, backend developer and Codex agent in the separate Jobbleder App project |
| Scope | Transfer candidate knowledge for review; neither an approved App specification nor an implementation schedule |
| Candidate status | CANDIDATE — PENDING APP ROADMAP REVIEW (all six) |
| Release status | RELEASE R05 — HOLD; A02 — ACCEPTED — UNPUBLISHED |
| Revision history | v1.0: initial handover of six accepted informational candidates; no external research or App access |
| Owner review | This document awaits owner review. Acceptance of the baseline does not approve any App candidate or release. |

The baseline file retains its historical READY FOR OWNER REVIEW / 06A.1G PENDING record. The owner’s present authorization establishes baseline acceptance and authorizes this handover only. Neither accepted source document is rewritten. Candidate statuses in this handover describe pending App review, not an upgrade to approved requirements.

## 2. Executive Summary

Six candidates transfer the accepted marketing research into a separate App roadmap review: contextual regulatory decisions; customer identity/capability evidence; consistent financial representations; distinct invoice/delivery/business/payment lifecycles; dated regulatory milestones; and electronic availability/archival boundaries. They retain their original identifiers and meanings.

The inherited baseline distinguishes 2027 issuing, approved formats, original-format electronic-invoice retention and electronic-accounting-data availability changes; 2028 buyer identification/forwarding changes; the end of the alternative-format agreement transition on 31 December 2029; and 2030 receipt fulfilment/digital bookkeeping. Applicability depends on the parties, transaction, date, recipient context and applicable exceptions/transition/individual relief. Registry specificity is administrative interpretation, not additional statutory wording. [RB-REQ-002–006,010–013,017–022,026; LEG-001–007]

The four unresolved eligibility questions remain unresolved. A suggested product safeguard is to represent unknown eligibility or inconclusive discovery explicitly and route decisions for review; this is a proposed safeguard, not a new legal exemption or duty. The separate FAQ-schema discrepancy remains non-regulatory. A shared financial snapshot, historical evidence, idempotent processing, scoped access, integrity checks and recovery are architectural/product candidates, not independent statutory mandates. [RB-REQ-003,010–012,015–016,022–025; RB-OQ-001–005]

Review scope/dates and unknown cases first; investigate counterparty evidence and financial-document integrity together; review lifecycle/provider semantics and archival needs with those foundations. No work sequence overrides the existing App roadmap. Educational articles need accurate sources, applicable qualifications and publication authorization; generic education does not require a live EHF implementation. Product-specific tutorials/launch claims do. R05 remains HOLD.

## 3. Purpose and Scope

This package is self-contained for a separate App review: it supplies the six detailed candidate specifications, inherited conclusions/qualifications, source identities, open questions, dependencies and proposed future review criteria. Conversation history is not required. Official sources and the accepted baseline are linked for authoritative follow-up; no source is newly retrieved here.

The marketing repository alone was read and this handover alone is created. The separate App, backend, administration, databases, provider accounts and infrastructure were not accessed. No assumption is made about their existing implementation quality or completeness. No provider, database schema, API contract, storage service, migration, numbering algorithm or financial calculation change is selected. Conceptual data/validation needs identify investigation subjects, not final designs.

All potential functional/architectural implications and future acceptance criteria remain proposals pending App review. No existing App phase is renamed, reordered, replaced or approved; no new App phase identifier is assigned. The exact phase manifest is one file: `docs/growth-ehf-technical-roadmap-handover-v1.0.md`.

## 4. Regulatory Baseline and Evidence Hierarchy

| Code | Category | Permitted interpretation |
| --- | --- | --- |
| A | Verified statutory / regulatory requirement | Inherited bounded conclusions with effective dates and exceptions; source statute/regulation outranks this package |
| B | Official administrative guidance | Practical scope/dispensation interpretation, including recipient registration and system transfer; distinguish from literal law |
| C | Official technical standard / implementation guidance | Format/response/network semantics, not proof of actual Jobbleder/provider behavior |
| D | Proposed product safeguard | Possible owner-reviewed protection against ambiguous decisions or failures; not automatically a legal obligation |
| E | Architectural recommendation / option | Conceptual investigation direction; requires reconciliation with existing App architecture |
| F | Unresolved question | Do not infer an exemption, obligation or settled design from missing evidence |

Each candidate labels inherited motivation A/B/C separately from D/E implications and F dependencies. “Verified” means the accepted 3 December evidence supports the qualified conclusion, not newly checked law, universal eligibility or professional legal certification. §15 retains all 26 bounded requirement records and the 15-source ledger for independent review; §12 copies all five open-question records exactly.

Bindings: LEG-001 and REF-001 are statutes/cross-references; LEG-002/003/004 and REF-002C are regulations. LEG-005/006/007 are administrative interpretation/practice. TECH-004/005 are technical standards; TECH-001/002/003 and REF-003 provide framework/implementation/public-sector guidance. Editorial conclusions, current-product evidence and TRH candidates do not establish new legal duties. Original 2026-12-03 retrieval results are inherited; no external source retrieval or source re-verification occurred in this phase.

## 5. Handover Status and Governance

| Decision / work item | Current status / owner |
| --- | --- |
| Baseline 06A.1F | ACCEPTED by marketing owner; source file preserved |
| Handover 06A.1G | READY FOR OWNER REVIEW; documentation complete after validation in §16 |
| Six TRH candidates | CANDIDATE — PENDING APP ROADMAP REVIEW; App roadmap owner must decide acceptance/scope |
| A01 Packages A/B | APPROVED — NOT IMPLEMENTED; no runtime authorization here |
| Packages C/D and future articles | DEFERRED; no new copy/implementation |
| A02 | ACCEPTED — UNPUBLISHED; release approval/date reconciliation still required |
| R05 / product launch | HOLD / not authorized |
| Next marketing phase | 06A.1H — Regulatory Content Corrections, recommended only; not started |

The App roadmap owner must reconcile these candidates with existing priorities, risks, design decisions and already completed work. A review outcome should record accepted/rejected/deferred scope and evidence before implementation is authorized. Marketing acceptance alone cannot approve App behavior, provider claims, prices/plan entitlements or statutory compliance. Any new legal evidence or changed interpretation returns through baseline change management rather than silently changing a candidate’s legal premise.

## 6. Technical Roadmap Candidate Register

| Identifier and original title | Status | Review responsibility / central question |
| --- | --- | --- |
| [TRH-EHF-001 — Regulatory Decision Model](#candidate-001) | CANDIDATE — PENDING APP ROADMAP REVIEW | Product/legal-scope review: what is known, applicable, unknown or needs manual review? |
| [TRH-EHF-002 — Customer Data and Recipient Capability Model](#candidate-002) | CANDIDATE — PENDING APP ROADMAP REVIEW | Identity/discovery review: what recipient capability is actually evidenced? |
| [TRH-EHF-003 — Unified Financial Snapshot for PDF and EHF](#candidate-003) | CANDIDATE — PENDING APP ROADMAP REVIEW | Financial/document integrity review: do representations reconcile to the same finalized sale? |
| [TRH-EHF-004 — Invoice, Delivery and Payment Lifecycle Separation](#candidate-004) | CANDIDATE — PENDING APP ROADMAP REVIEW | Processing/integration review: what event and business/payment meaning does each observation establish? |
| [TRH-EHF-005 — Regulatory Milestones 2027, 2028 and 2030](#candidate-005) | CANDIDATE — PENDING APP ROADMAP REVIEW | Compliance calendar review: which separate obligation and qualification applies at each boundary? |
| [TRH-EHF-006 — Electronic Availability and Archival Requirements](#candidate-006) | CANDIDATE — PENDING APP ROADMAP REVIEW | Availability/archival review: which artifacts and responsibilities actually fall within each obligation? |

No candidate is renamed, merged, removed or promoted. The register is a review handoff, not a claim that any corresponding system exists.

## 7. Detailed Technical Candidate Specifications

All candidate fields and proposed future criteria below are pending review. Criteria IDs `TRH-AC-*` identify proposed checks only; they are not App phase identifiers, approved implementation tickets or additional legal rules. Scope/context requirement references supplement the original register using the relevant mappings already present in the baseline’s per-requirement matrix; this does not broaden any candidate into a new implementation mandate.

<a id="candidate-001"></a>

### TRH-EHF-001 — Regulatory Decision Model

#### Current approval status

CANDIDATE — PENDING APP ROADMAP REVIEW. No App requirement, design or implementation approved.

#### Problem statement

Choosing an invoice channel from company form, VAT registration or a customer assertion alone can misclassify the sale. The accepted baseline has cumulative scope and exception conditions plus unresolved eligibility questions; a decision can legitimately remain unknown.

#### Business and product relevance

A contextual decision review could support correct customer guidance and prevent unsupported channel promises while preserving current conditional PDF use. It would not make Jobbleder an authoritative legal adviser.

#### Regulatory motivation

A: B2B issue/receipt, qualified exceptions, transition agreement and dated obligations. B: practical recipient-registration interpretation and individual dispensation practice. Public procurement and consumer distinctions are context tests, not a newly approved B2G integration. F: four eligibility questions remain open.

#### Applicable Regulatory Baseline requirement IDs

RB-REQ-002, RB-REQ-003, RB-REQ-004, RB-REQ-005, RB-REQ-006, RB-REQ-007, RB-REQ-008, RB-REQ-009, RB-REQ-010, RB-REQ-011, RB-REQ-012, RB-REQ-013, RB-REQ-019, RB-REQ-024, RB-REQ-026. Original source findings: REG-AUD-002, REG-AUD-003, REG-AUD-004, REG-AUD-022, REG-AUD-026.

#### Applicable source IDs

LEG-001, LEG-002, LEG-003, LEG-004, LEG-005, LEG-006, LEG-007; REF-001, REF-002C; REF-003 and TECH-003 only for inherited B2G context; TECH-001/TECH-004 only for the formats referenced by RB-REQ-005. Source passages/classes are in §15.

#### Evidence classification

A/B are inherited regulatory conclusions within their dates/scopes; C supports referenced formats/B2G context. The following decision workflow, input evidence and review safeguards are D/E proposals. Unknown eligibility is F; it is not resolved here.

#### Potential functional implications

D: distinguish customer classification from transaction classification; evaluate the relevant date, seller/buyer obligations, recipient capability, applicable transition/exception evidence and unresolved conditions. Present an indeterminate/manual-review outcome when evidence is insufficient. Do not automatically declare exempt or obligated.

#### Potential architectural implications

E: investigate a reviewable, version-referenced decision record separate from mutable customer profile data. A reasoning trail could identify the rule/evidence considered and why review was requested. No decision engine implementation, rule language, schema or enforcement mechanism is chosen.

#### Candidate data requirements

D/E: seller and buyer identity/classification context, sale category, relevant date, recipient-capability evidence reference, agreement evidence for alternate formats, documented exception/dispensation scope where available, rule/evidence version and review rationale. Unknown values must remain distinguishable from false. Any minimal evidence set needs owner/legal-scope review.

#### Candidate validation requirements

D/E: verify required context is present, applicable date and source version are identifiable, agreement/relief evidence matches the sale, and unresolved §1-2 questions do not produce an automatic entitlement. Treat VAT as one relevant contextual fact where cited, never the sole B2B decision rule.

#### Potential failure scenarios

ENK/AS-only rule; VAT-registered treated as the complete test; missing country or buyer obligation; stale recipient evidence; transition applied after expiry; a PDF user assumed dispensed; unknown eligibility silently classified exempt; service-only case assigned goods relief; current profile changes retrospectively alter prior reasoning.

#### Dependencies on other candidates

TRH-EHF-005 supplies dated boundaries; TRH-EHF-002 supplies identity/capability evidence; TRH-EHF-003 supplies finalized transaction context. TRH-EHF-004/006 may preserve processing and historical reasoning. Dependencies are conceptual, not approved sequencing.

#### Open design questions

Who owns legal interpretation and manual review? What facts can a user reliably attest? Which observation date governs a decision? How should changes be explained or reviewed? Which unknown outcomes prevent submission versus merely require human confirmation? The owner must decide this risk policy; uncertainty is not an implied statutory ban.

#### Unresolved regulatory dependencies

RB-OQ-001, RB-OQ-002, RB-OQ-003 and RB-OQ-004 remain open exactly as copied in §12. Do not automate their detailed eligibility outcomes before appropriate resolution. RB-OQ-005 has no regulatory decision-model effect.

#### Suggested application repository investigation

In a separately authorized App review, identify existing customer/seller/transaction classification, invoice creation/finalization boundaries, eligibility messaging, tenant ownership, review history and versioning. Compare existing behavior with this context model without assuming deficiencies. No App repository is accessed here.

#### Explicit exclusions

No unconditional ENK/AS or VAT-only rule; no definitive low-turnover service exemption; no individual tax opinion; no new mandatory channel architecture; no provider selection, schema, API, migration or App phase assignment.

#### Required owner decisions

Accept/reject/defer this candidate; assign legal-scope/review ownership; define supported transaction scope and acceptable uncertainty handling; approve evidence and user-message policy; decide when any implementation is separately authorized.

#### Proposed future acceptance criteria

<a id="trh-ac-001-01"></a>

- **TRH-AC-001-01** (D/E proposal): Review scenarios distinguish B2B, consumer, public-procurement context, foreign/group cases and legal form; insufficient facts yield an explicit indeterminate/manual-review scenario rather than assumed exemption or obligation. Requirements: RB-REQ-002, RB-REQ-003, RB-REQ-007, RB-REQ-008, RB-REQ-009, RB-REQ-024, RB-REQ-026.

<a id="trh-ac-001-02"></a>

- **TRH-AC-001-02** (D/E proposal): Scenario review separates automatic conditions, agreement-based transition and individually granted relief; no unresolved service/turnover case is treated as settled. Requirements: RB-REQ-004, RB-REQ-005, RB-REQ-006, RB-REQ-010, RB-REQ-011, RB-REQ-012, RB-REQ-013, RB-REQ-019.

<a id="trh-ac-001-03"></a>

- **TRH-AC-001-03** (D/E proposal): A proposed decision record can explain the source/evidence/date and unresolved inputs used, with an owner-approved human-review path; no claim this record is itself mandated by law. Requirements: RB-REQ-002, RB-REQ-003, RB-REQ-006, RB-REQ-009, RB-REQ-010, RB-REQ-013.

<a id="trh-ac-001-04"></a>

- **TRH-AC-001-04** (D/E proposal): Boundary scenarios use the correct dated duty/transition and preserve the historical basis of a prior reviewed decision. Requirements: RB-REQ-002, RB-REQ-004, RB-REQ-006, RB-REQ-010, RB-REQ-019.

<a id="candidate-002"></a>

### TRH-EHF-002 — Customer Data and Recipient Capability Model

#### Current approval status

CANDIDATE — PENDING APP ROADMAP REVIEW. No App requirement, design or implementation approved.

#### Problem statement

A customer identity and a current registered receiving capability are different facts. A failed, stale or inconclusive lookup cannot truthfully establish confirmed absence of capability.

#### Business and product relevance

D: reliable identification/discovery could reduce wrong-recipient routing and misleading claims that a PDF route is permitted because a lookup failed. It could also support future identification changes without rewriting historical invoices.

#### Regulatory motivation

A: dated buyer-identification and forwarding rules. B: Skatteetaten’s practical recipient-registration/capability condition. C: Peppol/DFØ discovery and exchange context. No final endpoint, lookup or customer schema is prescribed by these sources.

#### Applicable Regulatory Baseline requirement IDs

RB-REQ-003, RB-REQ-014, RB-REQ-017, RB-REQ-018. Original findings: REG-AUD-002, REG-AUD-019, REG-AUD-025.

#### Applicable source IDs

LEG-004, LEG-005, LEG-007; TECH-001, TECH-002, TECH-003, TECH-004. LEG-004/005 support dated identity/forwarding; LEG-007 supports practical registration/system transfer; technical sources support discovery/exchange context, not a chosen provider.

#### Evidence classification

A/B/C establish the bounded identification/recipient/exchange motivations. Historical snapshots, evidence freshness, error distinctions and lookup policy below are D/E proposals. Entity-specific applicability and unavailable provider facts remain F.

#### Potential functional implications

D: distinguish legal customer identity, organisation number, country and customer class from endpoint/document capability. Conceptually expose separately: verified capability, confirmed absent capability, unavailable/failed discovery, stale evidence and inconclusive results. These are illustrative outcomes, not final status names or a legal enumeration.

#### Potential architectural implications

E: investigate separation of mutable customer records, observations of external capability and historical invoice-identification evidence. Consider provenance/time/freshness and supported document types. No lookup provider, MongoDB layout, API response contract or cache policy is selected.

#### Candidate data requirements

D/E: legal name/identity, organisation number where applicable, country, classification, electronic endpoint identifier, supported document types/profile, observation/source timestamp, discovery result and reason, evidence provenance and historical identity association. Exact required fields depend on approved scope and existing data.

#### Candidate validation requirements

D/E: validate identity consistency and applicable organisation-number rules; distinguish format checks from authoritative identity lookup; verify endpoint/document-type compatibility and observation freshness under a future policy. A timeout/lookup outage must not be recorded as confirmed non-registration.

#### Potential failure scenarios

Wrong organisation number or country; consumer incorrectly forced into a business identity; sender identity used as recipient; stale endpoint; recipient supports a different document profile; timeout mapped to absent; capability changes between draft and send; edited customer overwrites historical buyer evidence.

#### Dependencies on other candidates

TRH-EHF-001 consumes qualified discovery facts; TRH-EHF-005 supplies dated identification/forwarding context. TRH-EHF-003 needs stable invoice-party information; TRH-EHF-004 may observe delivery changes; TRH-EHF-006 may retain selected historical evidence.

#### Open design questions

Which identity is authoritative for supported customer classes/countries? What counts as a conclusive absence? How fresh must discovery be? What happens after a capability change or unsupported document type? Which user or process may override/confirm findings? Provider facts and owner policy remain to be investigated.

#### Unresolved regulatory dependencies

RB-OQ-004 affects entity classification and applicability; RB-OQ-001–003 remain with TRH-EHF-001/005 and must not be inferred from discovery data. RB-OQ-005 is unrelated to App recipient discovery.

#### Suggested application repository investigation

Later review existing customer/tenant identity, organisation-number handling, country/classification, invoice-party capture, discovery integrations if any, caching/error behavior and historical record access. Inspect only under separate App authorization.

#### Explicit exclusions

No Peppol provider selection, endpoint format mandate beyond accepted evidence, final MongoDB schema/API contract, automated eligibility conclusion from registry absence or guessed customer data, or assertion existing App data already meets these needs.

#### Required owner decisions

Supported customer countries/classes/document profiles; discovery provider evaluation scope; freshness/recheck and failure/manual-review policy; authority to correct identity; historical evidence/privacy policy and separate implementation authorization.

#### Proposed future acceptance criteria

<a id="trh-ac-002-01"></a>

- **TRH-AC-002-01** (D/E proposal): Representative identity scenarios preserve buyer/seller distinctions and apply future buyer requirements only within their supported dated scope. Requirements: RB-REQ-003, RB-REQ-017, RB-REQ-018.

<a id="trh-ac-002-02"></a>

- **TRH-AC-002-02** (D/E proposal): Discovery scenario review distinguishes supported document capability from merely finding an endpoint; provider observations identify their source/time without certifying the sale. Requirements: RB-REQ-003, RB-REQ-014.

<a id="trh-ac-002-03"></a>

- **TRH-AC-002-03** (D/E proposal): Failed, unavailable, stale and inconclusive lookup scenarios cannot silently become confirmed absence or an exemption decision. Requirements: RB-REQ-003.

<a id="trh-ac-002-04"></a>

- **TRH-AC-002-04** (D/E proposal): Historical invoice/customer evidence remains explainable after identity or recipient-capability changes, subject to approved data/access policy. Requirements: RB-REQ-003, RB-REQ-017, RB-REQ-018.

<a id="candidate-003"></a>

### TRH-EHF-003 — Unified Financial Snapshot for PDF and EHF

#### Current approval status

CANDIDATE — PENDING APP ROADMAP REVIEW. No App requirement, design or implementation approved.

#### Problem statement

Independent financial inputs or recalculation paths for PDF and structured invoices could produce representations of different amounts, parties or sale details. The law/technical baseline requires complete electronic information and correct underlying data, not a specific shared-snapshot implementation.

#### Business and product relevance

D/E: a shared finalized financial document is a candidate way to reconcile representations, support credit-note integrity and reproduce historical documents. It must be reviewed against existing work, not assumed missing or already satisfied.

#### Regulatory motivation

A: approved electronic formats/original-format retention. B: mandatory information must be in the structured invoice and attachments only supplement it. C: structured format, validation and processing do not establish commercial correctness. Shared finalization/snapshot architecture is E, not a statutory design command.

#### Applicable Regulatory Baseline requirement IDs

RB-REQ-001, RB-REQ-005, RB-REQ-014, RB-REQ-015, RB-REQ-016, RB-REQ-022, RB-REQ-025. Original findings: REG-AUD-017, REG-AUD-018, REG-AUD-021, REG-AUD-023.

#### Applicable source IDs

LEG-001, LEG-002, LEG-004, LEG-007; TECH-001, TECH-002, TECH-003, TECH-004, TECH-005. TECH-005 supports validation/business-decision separation in RB-REQ-025, not accounting calculation rules.

#### Evidence classification

A/B/C support document properties, information/attachment constraints and representation/retention context. A unified financial snapshot, reproducibility controls and the listed calculation review subjects are D/E. No new tax, discount, rounding or numbering rule is inferred.

#### Potential functional implications

D: review finalization as a common basis for PDF and EHF representations; compare identity, lines, totals and references; explain subsequent correction/credit-note relations. Draft editing, financial finalization and electronic submission should be considered separately, subject to existing App design.

#### Potential architectural implications

E: investigate whether a finalized shared financial record and versioned representation context can prevent divergent recalculation and support reproduction. Decide how immutable history, corrections and representation versions relate only after App review; do not select a database or alter renderers.

#### Candidate data requirements

D/E review subjects: invoice identity and numbering; seller/buyer identities; invoice lines; quantities and unit prices; discounts; VAT categories/amounts; currency; rounding and totals; payment information; required references; credit-note/original relationships; historical finalized values and representation/version provenance. This is a candidate data inventory, not a declaration every field is mandatory for every sale.

#### Candidate validation requirements

D/E: reconcile lines, discounts, VAT categories/amounts, rounding, currency and totals against the chosen finalized source; assess required identity/reference data for the actual transaction; prevent attachments replacing mandatory structured data; review correction links and historical reproducibility. No calculation algorithm or legal tax treatment is chosen.

#### Potential failure scenarios

PDF and XML have different totals, currency or buyer; changed unit price/discount after finalization; rounding differs by representation; missing required structured references hidden in PDF attachment; credit note points to the wrong original; reused invoice identity; regenerated historic view uses current customer details or current calculation behavior.

#### Dependencies on other candidates

TRH-EHF-002 supplies verified party context; TRH-EHF-001 supplies scoped requirements; TRH-EHF-005 dates applicable fields. TRH-EHF-004 relates submission to the finalized financial document; TRH-EHF-006 distinguishes stored originals, source values and reproducible views.

#### Open design questions

What is currently finalized and when? What numbering/immutability/correction guarantees already exist? Which values are authoritative for calculation and historical display? How are discounts, currency and rounding handled today? Which representation versions and exact original payloads are retained? No current implementation state is asserted.

#### Unresolved regulatory dependencies

This candidate does not decide RB-OQ-001–004; it consumes requirements and manual-review outcomes only when established. It cannot make a complete payload prove entity eligibility. RB-OQ-005 has no financial-snapshot effect.

#### Suggested application repository investigation

Separately review existing financial calculations, tenant ownership, numbering, invoice finalization/immutability, credit-note relations, current PDF input/rendering and any structured payload pipeline. Compare paths and historical reproducibility before proposing a design.

#### Explicit exclusions

No calculation, rounding, discount, VAT treatment or invoice-numbering change; no document schema/migration/rendering code edit; no assertion the App already meets these needs; no new legal shared-snapshot mandate or full accounting-system claim.

#### Required owner decisions

Financial source-of-truth/finalization ownership; supported document/currency/tax scenarios; correction and historical-reproduction policy; evidence necessary for reconciliation and review scope; separate approval before any implementation.

#### Proposed future acceptance criteria

<a id="trh-ac-003-01"></a>

- **TRH-AC-003-01** (D/E proposal): A future design review can demonstrate that PDF/structured representations refer to the same finalized identity, parties, lines and financial values for approved scenarios. Requirements: RB-REQ-001, RB-REQ-005, RB-REQ-015, RB-REQ-025.

<a id="trh-ac-003-02"></a>

- **TRH-AC-003-02** (D/E proposal): Mandatory structured-field and supplementary-attachment cases are assessed separately; a complete PDF attachment cannot conceal missing required electronic information. Requirements: RB-REQ-014, RB-REQ-015, RB-REQ-016.

<a id="trh-ac-003-03"></a>

- **TRH-AC-003-03** (D/E proposal): Proposed reconciliation examples cover currency, discounts, rounding, VAT and totals without silently recalculating a historical document or treating a view as the original payload. Requirements: RB-REQ-001, RB-REQ-022, RB-REQ-025.

<a id="trh-ac-003-04"></a>

- **TRH-AC-003-04** (D/E proposal): Numbering/correction/credit-note relationships and historical reproducibility are reviewed against existing App guarantees; no new algorithm is approved by this criterion. Requirements: RB-REQ-005, RB-REQ-022, RB-REQ-025.

<a id="candidate-004"></a>

### TRH-EHF-004 — Invoice, Delivery and Payment Lifecycle Separation

#### Current approval status

CANDIDATE — PENDING APP ROADMAP REVIEW. No App requirement, design or implementation approved.

#### Problem statement

A single invoice “sent/paid” indicator can conflate creation/finalization, provider submission, transport receipt, buyer decision and payment. A technically valid or delivered message may still be disputed; unknown outcomes and retries complicate interpretation.

#### Business and product relevance

D: distinguish what the product actually knows before presenting completion, retry or payment messages. This could avoid misleading users and help reconcile incidents without creating duplicate commercial documents or claiming unobserved settlement.

#### Regulatory motivation

C: TECH-005 separates transport acknowledgements, business responses and approval/payment-process information; RB-REQ-025 distinguishes validation from commercial truth. B: LEG-007 system-transfer context is inherited background, not a payment mandate. Separate lifecycle architecture is D/E.

#### Applicable Regulatory Baseline requirement IDs

RB-REQ-023, RB-REQ-025. Original findings: REG-AUD-018, REG-AUD-024, REG-AUD-027.

#### Applicable source IDs

TECH-005 §§2.1.1/2.1.2/2.2 and TECH-004 §§14/15 through RB-REQ-025; LEG-007 is the original register’s system-transfer context only. Provider behavior is not evidenced by those general sources.

#### Evidence classification

C establishes limited message semantics; B provides inherited transfer context. Separate lifecycles, illustrative states, deduplication/retry controls and payment reconciliation are D/E proposals, not an asserted statutory state machine. Actual provider responses remain F.

#### Potential functional implications

D: consider distinct financial-document, electronic-delivery, business-response and payment lifecycles. Illustrative observations include validation failure, submission failure, transport acknowledgement, delivery confirmation, business rejection, duplicate attempt, retry pending, unknown delivery outcome and payment reconciliation. These labels/transitions are examples only; “payment initiated” must not automatically mean settled.

#### Potential architectural implications

E: investigate correlation between a finalized document, submission attempts, external observations, business responses and independently sourced payment evidence. Consider idempotency, duplicate/delayed/out-of-order responses and uncertain outcomes. No final event model, status enum, retry policy or provider contract is chosen.

#### Candidate data requirements

D/E: finalized document reference, attempt/correlation identifiers, observation source/time, raw-to-interpreted response relationship, validation outcomes, reported delivery/business status, failure reason, duplicate/retry relationship, uncertainty and payment reconciliation evidence where actually supported. Not all sources provide all events.

#### Candidate validation requirements

D/E: verify responses relate to the correct tenant/document/attempt, interpret provider semantics against documented capabilities, preserve unknown rather than assert success/failure, and avoid duplicate financial identity on retry. Distinguish payload validation success from business approval and payment evidence.

#### Potential failure scenarios

Submission succeeds but response times out; duplicate send after unknown result; acknowledgement treated as acceptance; rejection after transport success; late callback overwrites newer state; wrong tenant/document correlation; payment initiation marked paid; retry creates a new invoice identity; missing provider receipt treated as confirmed nondelivery.

#### Dependencies on other candidates

TRH-EHF-003 provides a stable financial identity; TRH-EHF-002 supplies recipient context; TRH-EHF-001/005 qualify allowed context/date; TRH-EHF-006 considers evidence persistence and authorized recovery. Provider semantics may block specific lifecycle/retry decisions across all these candidates.

#### Open design questions

Which events are actually observable and authenticated? Does a provider distinguish submission from delivery and business response? What is its deduplication/retry support? How is an uncertain result reconciled? What independent source proves payment? Which current App lifecycle/idempotency guarantees already exist?

#### Unresolved regulatory dependencies

No RB-OQ-001–004 resolution is assumed; uncertain eligibility is separate from unknown transport outcome. RB-OQ-005 is unrelated. Provider-specific capabilities and operational meanings require future evidence before defining final states/transitions.

#### Suggested application repository investigation

Later inspect existing financial status, delivery processing, external correlation, callback authorization, retry/idempotency, reconciliation and payment observations alongside provider documentation actually chosen by the owner. No integration or provider is inspected/selected here.

#### Explicit exclusions

No final status machine, mandatory response implementation, automatic payment claim, provider API contract, retry schedule, duplicate-submission policy or assertion existing App behavior is defective. No access-point certification or successful-delivery guarantee.

#### Required owner decisions

Observable lifecycle scope, user-facing uncertainty policy, sources of payment truth, provider evaluation, recovery/retry risk tolerance, ownership of incident review and authorization before implementation.

#### Proposed future acceptance criteria

<a id="trh-ac-004-01"></a>

- **TRH-AC-004-01** (D/E proposal): Scenario review keeps financial finalization, submission, transport evidence, business decision and settlement distinct; every displayed statement can be tied to actual evidence. Requirements: RB-REQ-023, RB-REQ-025.

<a id="trh-ac-004-02"></a>

- **TRH-AC-004-02** (D/E proposal): Unknown outcome, duplicate/retry and late/out-of-order response scenarios do not silently become success or create duplicate financial documents; concrete handling remains an approved future design decision. Requirements: RB-REQ-023.

<a id="trh-ac-004-03"></a>

- **TRH-AC-004-03** (D/E proposal): Business rejection after technical receipt and payment initiation without settlement cannot automatically become accepted/paid; tenant/document correlation is reviewed as a product safeguard. Requirements: RB-REQ-023, RB-REQ-025.

<a id="trh-ac-004-04"></a>

- **TRH-AC-004-04** (D/E proposal): A future provider-semantics review documents available/missing signals before final status names, transitions or integration claims are accepted. Requirements: RB-REQ-023, RB-REQ-025.

<a id="candidate-005"></a>

### TRH-EHF-005 — Regulatory Milestones 2027, 2028 and 2030

#### Current approval status

CANDIDATE — PENDING APP ROADMAP REVIEW. No App requirement, design or implementation approved.

#### Problem statement

A single “2027 EHF requirement” conflates separate commencement dates, practical recipient conditions, transition expiry, buyer fields, receipt, availability and bookkeeping. Incorrect timing could mislead both user decisions and product launch communication.

#### Business and product relevance

D: maintain a reviewed temporal context for decisions, data completeness, operational planning and truthful communication. A regulatory milestone does not establish a Jobbleder delivery commitment or force every related feature into one release.

#### Regulatory motivation

A: separate dated obligations and transition periods; B: practical recipient condition and dispensation examples; F: individual eligibility remains unresolved. The accepted milestone matrix in §9 supplies context, conditions, sources and required future verification.

#### Applicable Regulatory Baseline requirement IDs

RB-REQ-002, RB-REQ-004, RB-REQ-005, RB-REQ-006, RB-REQ-010, RB-REQ-011, RB-REQ-012, RB-REQ-017, RB-REQ-018, RB-REQ-019, RB-REQ-020, RB-REQ-026. Original findings: REG-AUD-001, REG-AUD-019, REG-AUD-020, REG-AUD-022. RB-REQ-003 qualifies practical issuing context in §9; RB-REQ-021/022 remain referenced there through the availability/retention candidate, without changing this candidate’s original scope.

#### Applicable source IDs

LEG-001, LEG-002, LEG-003, LEG-004, LEG-005; LEG-006/LEG-007 only where §9 explicitly records the inherited dispensation/recipient qualifications. REF-001/REF-002C support the unresolved cumulative eligibility context of RB-REQ-010.

#### Evidence classification

A establishes dated legal/regulatory changes. B explains practical administration and potential relief. An effective-dated rule review, evidence/version metadata and release checklist are D/E recommendations. Source changes and unresolved eligibility remain F.

#### Potential functional implications

D: evaluate the appropriate obligation/date, distinguish current from future fields and preserve transition limitations. Owner-reviewed future checks could prevent treating the receipt deadline as the issuing deadline or a statutory date as a product-launch promise.

#### Potential architectural implications

E: investigate how existing rule versions, relevant document/transaction dates, configuration, historical reasoning and release gates could be reconciled. Do not choose a feature-flag system, rules engine, rollout mechanism or retroactive migration.

#### Candidate data requirements

D/E: source/version identity, evidence observation date, relevant effective date, duty type, transaction/entity conditions, transition interval, referenced exception/dispensation, decision review date and uncertainty. These are conceptual review data, not a prescribed schema.

#### Candidate validation requirements

D/E: boundary scenarios before/at/after accepted dates; receipt versus issue and availability versus bookkeeping; transition by agreement ends after 31 December 2029; no automatic classification where threshold/entity interpretation is unknown. Recheck future-changing sources only when separately authorized.

#### Potential failure scenarios

2030 receipt deadline used to defer 2027 issuing; 2027 availability interpreted as universal electronic bookkeeping; 2028 buyer changes applied indiscriminately early; agreed alternate format used after transition; closure relief advertised as general grace; old rule silently overwrites historical evidence; product launch date inferred from legislation.

#### Dependencies on other candidates

Joint review with TRH-EHF-001 is necessary for dated applicability. TRH-EHF-002/003 consider future identity/data completeness; TRH-EHF-004 considers processing context; TRH-EHF-006 separates availability and retained originals. Owner/legal evidence review can block detailed rules, not generic education.

#### Open design questions

Which date is relevant for each actual business scenario? How is accepted evidence versioned? Who monitors/reviews changes? What existing App phases already address these duties? Which product behaviors are in approved scope versus handled by other systems/responsible parties? No answer is selected here.

#### Unresolved regulatory dependencies

RB-OQ-001–004 constrain detailed exception applicability, service-only treatment, calculations and entity-specific decisions. They remain open; §9 includes them where relevant. RB-OQ-005 is not a statutory milestone question.

#### Suggested application repository investigation

In a separately authorized review, compare existing compliance calendar, rule/date handling, buyer-data validation, financial/document versions, release approvals and existing roadmap commitments with §9. Do not reorder or assign existing phases in this handover.

#### Explicit exclusions

No additional statutory date, product release deadline, feature-flag implementation, automated monitoring, new App phase or universal all-business rule. No accounting-system capability claim or authorization to release R05.

#### Required owner decisions

Assign regulatory-change ownership and scope of App review; approve interpretation of actual cases and product responsibilities; reconcile existing roadmap phases; separately decide feature and marketing release gates.

#### Proposed future acceptance criteria

<a id="trh-ac-005-01"></a>

- **TRH-AC-005-01** (D/E proposal): Boundary review covers every applicable §9 milestone, with its specific parties, condition, exception, source and distinction from other duties. Requirements: RB-REQ-002, RB-REQ-004, RB-REQ-005, RB-REQ-006, RB-REQ-010, RB-REQ-011, RB-REQ-012, RB-REQ-017, RB-REQ-018, RB-REQ-019, RB-REQ-020, RB-REQ-026.

<a id="trh-ac-005-02"></a>

- **TRH-AC-005-02** (D/E proposal): Unresolved exception/crossing/entity scenarios remain explicitly undecided pending evidence; no calendar flag turns unknown eligibility into an exemption or duty. Requirements: RB-REQ-010, RB-REQ-012, RB-REQ-026.

<a id="trh-ac-005-03"></a>

- **TRH-AC-005-03** (D/E proposal): Product/release proposals distinguish legal dates from implementation commitments, receipt from issue and availability from bookkeeping. Requirements: RB-REQ-002, RB-REQ-004, RB-REQ-019, RB-REQ-020.

<a id="trh-ac-005-04"></a>

- **TRH-AC-005-04** (D/E proposal): A proposed change-impact record identifies source/evidence version and affected candidates/content without silently rewriting earlier accepted conclusions. Requirements: RB-REQ-002, RB-REQ-004, RB-REQ-006, RB-REQ-017, RB-REQ-018, RB-REQ-019, RB-REQ-020.

<a id="candidate-006"></a>

### TRH-EHF-006 — Electronic Availability and Archival Requirements

#### Current approval status

CANDIDATE — PENDING APP ROADMAP REVIEW. No App requirement, design or implementation approved.

#### Problem statement

Preserving only a PDF view may omit the electronic original, while retaining arbitrary logs indefinitely is not justified simply by invoice-retention rules. Availability of electronic accounting data, original-format invoice retention and operational recoverability are distinct concerns.

#### Business and product relevance

D/E: review which financial originals/representations/evidence the service is responsible for, and how authorized users can retrieve/reproduce/export them after changes, incidents or cessation. No assumption is made that Jobbleder is the customer’s full bookkeeping/archive system.

#### Regulatory motivation

A: retained documentation/storage duties under applicable §1-2, original electronic-invoice format retention from 2027, the 2027 availability exception removal and applicable post-cessation availability. Specific obligations depend on data/entity/service context; backups, access-control and integrity mechanisms below are proposed safeguards.

#### Applicable Regulatory Baseline requirement IDs

RB-REQ-011, RB-REQ-020, RB-REQ-021, RB-REQ-022. Original findings: REG-AUD-020, REG-AUD-023.

#### Applicable source IDs

LEG-001 §13 and related retained duties; LEG-002 commencement; LEG-004 future §1-2 and §§7-7/7-8/Part II; LEG-005 availability explanation; TECH-004 only as representation context already referenced by RB-REQ-022.

#### Evidence classification

A establishes bounded retention/availability requirements; B summarizes the availability amendment; C supports representation context. Access authorization, audit evidence, backup/recovery, checksums and retrieval design are D/E options, not invented storage-location or retention obligations. Responsibility/scope decisions remain F.

#### Potential functional implications

D: distinguish financial source data, finalized document representations, structured originals, validation results, delivery evidence and historical records; support review of authorized retrieval/export/reproduction needs. Avoid promising that a visual PDF replaces the original structured invoice.

#### Potential architectural implications

E: investigate integrity, historical association and authorized access across stored original payloads, document versions and selected evidence. Review backup/recovery and restoration testing as safeguards. No storage infrastructure, encryption/key design, retention engine or geographic location is selected.

#### Candidate data requirements

D/E: document identity, finalized source/representation association, original payload and format/version identity where retained, provenance, selected delivery/validation evidence links, historical metadata and access/retrieval/export context. Evaluate distinct artifact classes rather than assigning every artifact the same legal period.

#### Candidate validation requirements

D/E: verify required originals remain original/retrievable and associated with the correct document/tenant; reconcile reproducible views; examine export completeness, integrity detection, authorized access and recoverability. Legal period/location/responsibility decisions must be separately reviewed, not inferred from technical convenience.

#### Potential failure scenarios

Only PDF view kept; current renderer changes historic output; original payload overwritten by retry; delivery evidence linked to another tenant/document; inaccessible archive despite retained bytes; corrupt export; recovery loses original metadata; deletion policy removes required records; all operational logs kept for an invented statutory period.

#### Dependencies on other candidates

TRH-EHF-003 identifies finalized values/representations; TRH-EHF-004 separates delivery/business/payment evidence; TRH-EHF-002 historical identity and TRH-EHF-001 reviewed scope may matter; TRH-EHF-005 supplies separate availability/retention dates. Responsibility decisions can constrain all candidates.

#### Open design questions

Which obligations belong to Jobbleder’s actual service versus external accounting/provider/customer processes? Which artifact class has which verified retention/retrieval need? What current immutable history/export/access/recovery work already exists? How is cessation handled by responsible parties? What is reproducibility evidence versus original-format storage?

#### Unresolved regulatory dependencies

No new period or location requirement is inferred. RB-OQ-001–004 can affect specific exception scope through TRH-EHF-001/005, but do not resolve this candidate’s service-responsibility boundary. RB-OQ-005 is unrelated. Detailed responsibility/retention-class review remains necessary before design.

#### Suggested application repository investigation

Later review tenant authorization, finalized document/history storage, original structured payload handling if any, export/download, selected evidence linkage, integrity checks, backup/recovery and cessation responsibilities against existing roadmap decisions. No App/storage inspection occurred here.

#### Explicit exclusions

No invented retention period, storage-location rule, permanent retention of all logs, infrastructure selection, archival implementation or universal full-accounting-system responsibility. Six-month post-cessation availability is not a replacement for separate retention periods or a period for every artifact.

#### Required owner decisions

Service responsibility and artifact scope; authoritative retention/location advice where needed; access/privacy/export requirements; recovery objectives and evidence selection; separate approval of any design or implementation.

#### Proposed future acceptance criteria

<a id="trh-ac-006-01"></a>

- **TRH-AC-006-01** (D/E proposal): A future artifact review identifies required structured originals separately from PDF views and financial source data; retained originals can be linked to their document without treating a regenerated view as the original. Requirements: RB-REQ-011, RB-REQ-022.

<a id="trh-ac-006-02"></a>

- **TRH-AC-006-02** (D/E proposal): Availability/cessation scenarios are reviewed separately from digital bookkeeping and retention; the accepted six-month availability statement is not generalized to every log or archive period. Requirements: RB-REQ-020, RB-REQ-021.

<a id="trh-ac-006-03"></a>

- **TRH-AC-006-03** (D/E proposal): Authorized retrieval/export, integrity detection and recovery are assessed as proposed safeguards against existing App behavior, with no provider/storage choice made by this criterion. Requirements: RB-REQ-011, RB-REQ-022.

<a id="trh-ac-006-04"></a>

- **TRH-AC-006-04** (D/E proposal): Owner-reviewed artifact/responsibility matrix assigns no unsupported period/location rule and distinguishes legal obligations from operational evidence retention policy. Requirements: RB-REQ-011, RB-REQ-020, RB-REQ-021, RB-REQ-022.

## 8. Cross-Candidate Dependencies

The following are E review dependencies, not statutory architecture or an approved implementation order. A dependency can be an unanswered question rather than missing code.

| Candidate | Inputs / investigation dependencies | Downstream concern / potential blocker |
| --- | --- | --- |
| TRH-EHF-001 | 005 dated rules;002 identity/discovery;003 actual financial/transaction context | Unknown legal eligibility can block a definitive automatic decision; does not prove all sending must be blocked by law |
| TRH-EHF-002 | 001 supported classes/scope;005 dates; owner/provider discovery evidence | 003 needs invoice-party evidence;004 needs recipient/correlation context; a lookup failure is not absence |
| TRH-EHF-003 | 002 identity;001 scoped information;005 temporal fields; existing financial-integrity work | 004 needs stable financial identity;006 needs original/representation boundaries; finalization/numbering decisions may constrain integration |
| TRH-EHF-004 | 003 stable document identity;002 actual recipient evidence; provider semantics;001/005 allowed context | Retry/idempotency and uncertain-outcome policy affect006 retained evidence and user communication |
| TRH-EHF-005 | 001 unresolved applicability; accepted sources/versions; owner monitoring responsibility | Provides dates to001/002/003/006; changes must be impact-reviewed, not silently applied |
| TRH-EHF-006 | 003 artifact identity;004 actual observed evidence;005 dates; service/responsibility/access review | Retention/export/recovery boundaries can constrain all candidates; do not defer these questions until after provider assumptions harden |

Investigate001+005 together and002+003 together; bring004+006 into those reviews early. Provider response/discovery capabilities, existing tenant authorization, finalization/numbering/correction guarantees and service archival responsibility may block design choices across groups. No rule here requires replacing existing architecture.

## 9. Regulatory Milestone Matrix

Only inherited baseline milestones are included. Dates are regulatory/context boundaries, never Jobbleder launch commitments. Conditions and exceptions must travel with each row. “Future verification” means a separately authorized current-source/case/product check before that specific use; no new retrieval is performed here.

| Effective date / event | Requirement IDs / source IDs | Affected context | Transition / known exceptions / unresolved eligibility | Potential product impact (D/E) | Potential marketing impact | Required future verification | Candidate release dependencies (not approved gates) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 25 September2026, immediate regulation effect | RB-REQ-004; LEG-003 §1/PartII | Receipt fulfilment transition | Receipt provision commences2027; fulfilment allowed by2030; relevant future exceptions | 005 can distinguish legal commencement from deadline | Do not state all must receive in2027 | Confirm applicable receipt scope when designing it | 001/005 applicability; inbound product claim separately gated |
| 1 January2027 — issue/definition | RB-REQ-001, RB-REQ-002, RB-REQ-003; LEG-001/002/005/007 | Bookkeeping seller→bookkeeping buyer goods/services | Practical receiving capability/registered recipient; automatic conditions, format agreement, granted relief; OQ001–004 remain | 001/002/003 review classification, identity and structured content | Qualified B2B issuing wording; EHF not universally available in Jobbleder | Current source and actual parties/transaction before detailed decision | 001+005 context,002 evidence,003 content; no statutory launch promise |
| 1 January2027 — formats/transition start | RB-REQ-005, RB-REQ-006; LEG-004 §5-2-9/PartII; LEG-001/005/006 | Approved invoice/self-billing processes | Version3.0+ listed formats; other qualifying structured formats by agreement through2029-12-31; PDF not such a format | 003/001 assess format/content and agreement evidence | Approved REG-AUD-003 correction scope; no unilateral choice claim | Current technical profiles and actual agreement where relevant | 001/003/005; provider specifics reviewed separately |
| 1 January2027 — conditional §1-2 relief | RB-REQ-010, RB-REQ-011, RB-REQ-012; LEG-004/006; REF-001/002C | Only fully qualifying entities | Receipt sentence future2030; cumulative exclusions, retained duties and literal goods/system-functionality wording; OQ001–004 open | 001/005 cannot auto-decide unresolved service/calculation cases | No threshold restoration in A01 or automatic ENK advice | Authoritative interpretation and entity facts before detailed rule | 001+005 unknown/manual-review scope; no automatic entitlement |
| 1 January2027 — specified other exceptions | RB-REQ-026; LEG-004/005/006 | Stated bankruptcy/sector documentation | Specific scope, not whole-sector waiver; §1-1 receipt sentence2030; entity questions remain | 001/005 must not generalize exception categories | Keep generic exception qualification | Specific provision/case before implementing any sector rule | 001/005 supported-scope decision |
| 1 January2027 — electronic original retention | RB-REQ-022; LEG-001 §13second, LEG-002; TECH-004 representation context | Electronic invoices within rule | Original structured format retained; view not substitute; no new period/location generalized here | 003/006 review originals versus views and responsibilities | A04 knowledge without inventing archive capability | Actual artifact/service responsibility and applicable retention rules | 003/006 source/representation boundary; owner retention review |
| 1 January2027 — availability amendment | RB-REQ-020; LEG-004 §§7-7/7-8/PartII; LEG-005 | Relevant electronic accounting information under§13b | Old under-NOK5million exception removed; other applicable exceptions assessed; not universal digital bookkeeping | 005/006 review availability/export responsibility | Do not conflate with2030 bookkeeping; public PackageC deferred | Service/data scope and applicable exception facts | 001/005/006 responsibility review |
| 30 June2027 — conditional closure example | RB-REQ-013; LEG-006 §5.3 | Individual dispensation applicant | Documented closure by this date is a possible ground only; application/assessment required | 001 review documented grant/scope rather than infer relief | No common PDF grace period | Actual individual evidence/decision and current guidance before reliance | 001/005 evidence policy; no release-date inference |
| During2027 — system-change examples | RB-REQ-013; LEG-006 §5.3 | Specific bespoke ERP/foreign-system applicants | 2026 contract/2027 completion or documented foreign adaptation context; case assessment; exceptionally longer foreign relief possible | 001/005 distinguish examples from actual granted dispensation | Do not promise extensions | Actual grant and constraints before detailed reliance | 001/005 manual-review policy |
| 1 January2028 — buyer identification | RB-REQ-017; LEG-004 §5-1-2/PartII; LEG-005 | Sale to bookkeeping buyer; stated conditional MVA case | Buyer organisation number always in relevant case; not a consumer identifier mandate; entity scope matters | 002/003/005 review completeness and dated validation | Do not make today’s address-or-number statement an early future duty; PackageC deferred | Actual buyer case and current text before detailed validation | 002/003/005 date/data review |
| 1 January2028 — forwarding | RB-REQ-018; LEG-004 §5-2-1fourth/PartII; LEG-005 | Bookkeeping buyer | No agreement opt-out for this buyer case; distinguish others’ stated written-agreement/statutory alternatives | 001/002/005 review applicable document dispatch responsibility | Do not apply all future forwarding wording indiscriminately early | Actual distribution workflow/responsibilities | 001/002/004/005 review; no proof current dispatch exists |
| 31 December2029 — last transition day | RB-REQ-006; LEG-004 PartII | Alternative structured-format agreement | After expiry do not infer indefinite permission; applicable exceptions/actual dispensation separately considered | 001/003/005 review dated format selection | Preserve limited period; no ordinary-PDF transition entitlement | Current law/profile and actual relief at use time | 001/003/005 temporal review |
| 1 January2030 — receipt fulfilment | RB-REQ-004, RB-REQ-010, RB-REQ-026; LEG-001/003/004 | Covered bookkeeping purchasers | Receipt relief sentences in§§1-1/1-2 within their conditions; OQ001–004 remain where relevant | 001/005 assess supported responsibilities; no assumed inbound implementation | Do not promise Jobbleder receiving functionality | Current scope, responsibility and product evidence before inbound claim | Owner decides any inbound scope separately;001/005/006 review |
| 1 January2030 — digital bookkeeping | RB-REQ-019, RB-REQ-011; LEG-001 §7fourth, LEG-002/004/005 | Covered bookkeeping-obligated parties | Regulatory/individual exceptions; retained documentation/storage not erased | 001/005/006 review service boundary versus complete accounting system | No full-accounting-system or2030 product-launch claim | Actual service and exception applicability; current system requirements | 001/005/006 responsibility decision; no new accounting mandate for Jobbleder inferred |
| At calendar-year threshold crossing | RB-REQ-012, RB-REQ-010; LEG-004 future§1-2 | Entity that actually qualified for exception | Exception ends from crossing; detailed computation/entity/service questions OQ001–004 unresolved | 001/005 must preserve uncertainty and actual evidence | No threshold-only examples without resolution | Calculation guidance, actual facts and interpretation | 001/005 manual-review/eligibility policy |
| After cessation — at least six months availability | RB-REQ-021; LEG-004 §7-7third/PartII | Covered electronic accounting information after closure; rule effective2027-01-01 | Availability not substitute for separate longer retention; not period for all evidence/logs | 006 review retrieval/export/closure responsibility | No blanket archive duration or service guarantee | Responsible-party/data-class applicability and retention review | 005/006 responsibility and availability assessment |

The baseline also records 1 July2026 commencement of other amended laws and mixed immediate29September2026 changes not developed into an EHF App duty. They remain source-history context; no extra App candidate, obligation or implementation deadline is inferred. Public procurement is an existing separate context (RB-REQ-008), not newly commenced by this matrix.

## 10. Proposed Application Roadmap Review Sequence

This is a dependency-based, non-binding review sequence, with no implementation dates, new App phase IDs or replacement/reordering of the existing roadmap. The App roadmap owner may adapt it after inspecting actual work.

1. Reconcile scope/governance and existing work: review001+005, source hierarchy, business/transaction coverage, four unresolved eligibility questions and owner review responsibilities. An unknown must remain explicit.
2. Investigate002+003 together: identity/capability evidence and the existing financial-document foundation, including tenant boundaries, numbering, finalization, correction and calculations. Existing guarantees may satisfy parts of the candidate or constrain any proposed integration.
3. Investigate004+006 with those foundations: provider-observable semantics, attempts/correlation, idempotency/retry/unknown outcomes, artifact responsibilities, retrieval/export and recovery. Bring archival and authorization constraints forward rather than assuming they can be added after delivery design.
4. Resolve documented blockers and choose scoped proposals: owner reviews provider evidence, service responsibility, unknown-case policy and any necessary external interpretation. A blocked automatic eligibility subdecision need not block unrelated accurate education or all foundational investigation.
5. Only after separate owner decisions, assess actual implementation acceptance, existing-phase alignment and product/marketing release gates. Handover acceptance alone starts no implementation.

### Reconciliation with the existing App roadmap

Each area below is a requested future investigation, not an assertion of a defect or a claim of an approved App requirement.

| Existing-work review area | Candidates to reconcile | Review question |
| --- | --- | --- |
| Tenant authorization | 001,002,003,004,006 | Which tenant owns each identity, document, submission, response and export; how is access currently established? |
| Financial document numbering | 003,004 | What numbering/finalization rules already exist, and how do retries/corrections preserve financial identity? |
| Document immutability | 003,006 | Which state is final; can historical values/representations be reconstructed without silent edits? |
| Credit-note integrity | 003,004,006 | How are correction/original relationships and their representations currently maintained? |
| Financial calculation integrity | 003 | What approved rules determine quantities, prices, discounts, VAT, currency, rounding and totals? |
| Idempotency | 003,004 | What existing duplicate/retry guarantees exist, including unknown transport outcome? |
| EHF data completeness | 001,002,003,005 | Which required structured fields and references are available for actual approved scenarios? |
| Provider integration | 002,004 | What capability/discovery/transport/business-response evidence can a reviewed provider actually supply? No provider is selected. |
| Delivery processing | 004,006 | How are response correlation, delayed events and uncertain outcomes handled today? |
| Archival | 003,005,006 | Who is responsible for each original/artifact, its authorized retrieval and verified retention/availability? |

Assign review ownership and record decisions in the separate main project only after authorization. No access to that repository or automatic roadmap integration occurred here.

## 11. Product and Marketing Dependency Matrix

Product implementation gates apply to claims about actual Jobbleder capability, not automatically to accurate general educational explanations. Every educational publication still needs owner-approved copy/sources and its applicable release authorization.

| Destination | Knowledge/candidate relevance | Educational publication conditions | Product / communication gate |
| --- | --- | --- | --- |
| Existing EHF pre-launch communication | 001/005 legal context;002/003/004/006 constrain future claims | Preserve accepted qualified current text; no new content in this phase | EHF under development/unavailable; no launch date, price, plan entitlement, inbound feature, compliance or payment guarantee |
| Unpublished A02 educational article | General explanation;003/004 distinctions; no live-feature assertion | ACCEPTED—UNPUBLISHED; narrow source gate preserved; R05 approval and publication-date reconciliation still required | Generic EHF education needs no working Jobbleder EHF implementation; current PDF CTA/unavailable notice remains |
| Planned A03 — ENK/AS | 001/005, context from002 | No automatic implementation prerequisite; detailed eligibility statements require resolution of applicable OQ001–004 and separate approved copy | Do not turn unresolved eligibility into product exemption or live capability claim |
| Planned A04 — EHF versus PDF | 003/006;001 definitions/context | General format/original-view education can be source-based before product launch; separate publication approval | Jobbleder-specific archive/format features need actual verification |
| Planned A05 — sending EHF | 001/002/003/004/005 | Generic transfer/discovery explanation can precede launch when properly qualified; product-specific steps need evidence | Actual Jobbleder/provider sending tutorial is release gated; no XML-email shortcut or automatic-delivery guarantee |
| Planned A06 — Peppol | 002/004 and format context003 | General network/framework education needs sources and approval, not a Jobbleder access-point implementation | No certification, provider affiliation or supported functionality claimed without evidence |
| Future EHF product launch communication | All six candidates may inform scoped review | Baseline/handover acceptance alone is insufficient | Verify actual available scope, supporting acceptance evidence, prices/entitlements if claimed and owner launch authorization; no legal-date launch promise |
| Product-gated A07–A09 | Future actual-product evidence; candidate relevance depends on approved topics | Owner instructions designate these product-gated; titles/scope/URLs are not invented here | Keep gated until actual relevant functionality and separate copy/publication authorization; no drafts in this phase |
| Future EHF landing/home updates | 001/005 context; actual scope from others | Existing pre-launch versions remain unchanged | Only replace unavailable wording with verified owner-approved availability; receiving and sending separately evidenced |
| Future existing invoice-content updates | Current PDF/Free/Premium retained;003/004/006 future capability distinctions | R04 and17 KEEP remain unchanged; A/B approved scope not implemented; C/D deferred | No free/unlimited EHF or Premium EHF restriction inferred from PDF branding; protect current manual sending and timesheet intent |

RELEASE R05 remains HOLD. No educational article, product launch, inbound receiving claim, EHF entitlement or pricing is authorized by this handover. The source evidence remains dated3December2026, not a new production observation.

## 12. Open Regulatory Questions and Implementation Constraints

The following five records are copied verbatim from baseline §11, including titles, evidence, missing information and blocking classification. Four are unresolved regulatory eligibility questions. RB-OQ-005 is separately a non-regulatory evidence discrepancy. Wording referring to the baseline/audit phase retains its historical meaning; nothing is newly resolved or re-retrieved here.

### RB-OQ-001 — Goods versus services wording

- Description / existing evidence: LEG-004 future§1-2 issuing sentence literally says “salg av varer”; general§10 rule says goods/services; audit RB-05/REG-AUD-022 preserves literal difference.
- Missing interpretation/information: Authoritative interpretation of whether/how that relief applies to services; no silent text correction.
- Potential impact: Could change detailed issuing-exception advice.
- Affected editorial destinations: A03; any later A01 detailed expansion (currently unauthorized).
- Affected roadmap candidates: TRH-EHF-001/005.
- Required resolution before use: Obtain authoritative clarification or separately reviewed legal interpretation before detailed public/product eligibility use.
- Current classification: NON-BLOCKING current generic baseline; BLOCKING definitive service-exemption advice.

### RB-OQ-002 — Service-only low-turnover businesses

- Description / existing evidence: Full §1-2, functionality condition and exclusions verified; OQ001 remains.
- Missing interpretation/information: Application to service-only actual fact patterns, distinguishing retained duties, electronic issuing and receipt.
- Potential impact: Could misstate which duties remain for craftspeople selling only services.
- Affected editorial destinations: A03; detailed A05 recipient/issuing examples.
- Affected roadmap candidates: TRH-EHF-001/005.
- Required resolution before use: Resolve service treatment and business facts before claiming a specific service-only exemption.
- Current classification: NON-BLOCKING current A01/A02; BLOCKING detailed exemption examples or operational rules.

### RB-OQ-003 — Detailed turnover calculation

- Description / existing evidence: Literal “ikke overstiger50 000” during calendar year and end-at-crossing verified; no formula established.
- Missing interpretation/information: Treatment of calculation edge cases and exact crossing evidence; no replacement by profit or VAT rolling-period shortcut.
- Potential impact: Could incorrectly classify exceptions or transition timing.
- Affected editorial destinations: A03; future detailed eligibility explanations.
- Affected roadmap candidates: TRH-EHF-001/005.
- Required resolution before use: Obtain appropriate official/specialist calculation guidance before publishing calculation examples or automating eligibility.
- Current classification: NON-BLOCKING generic copy; BLOCKING detailed computation advice.

### RB-OQ-004 — Entity-specific eligibility and cross-reference application

- Description / existing evidence: Full exclusion text; regnskapsloven forms/ENK conditions and tax-regulation exclusion list retrieved.
- Missing interpretation/information: Actual entity, accounting, VAT-return/registration and referenced tax-category facts; foreign/special-sector cases not exhaustively reviewed.
- Potential impact: Could wrongly exempt an ENK/AS or foreign taxpayer.
- Affected editorial destinations: A03; any later international/tax expansion (currently deferred).
- Affected roadmap candidates: TRH-EHF-001/002/005.
- Required resolution before use: Verify the relevant business facts and current cross-references with appropriate professional/authority review before individualized advice.
- Current classification: NON-BLOCKING qualified public baseline; BLOCKING definitive entity-specific eligibility claim.

### RB-OQ-005 — Audit FAQ-schema description discrepancy (evidence, not regulatory)

- Description / existing evidence: Audit§10 table lists FAQPage for AUD-04, while its FAQ/date cell and following prose say no FAQPage. Audit otherwise reports no material product/legal discrepancy.
- Missing interpretation/information: Which schema description is correct for that observed page snapshot; removed raw copies cannot be re-inspected from disk in this phase.
- Potential impact: Could make an inherited schema-inventory assertion unreliable; does not change regulatory scope or accepted Free/PDF communication.
- Affected editorial destinations: Existing /fakturaprogram-gratis schema inventory only.
- Affected roadmap candidates: None; do not expand TRH scope.
- Required resolution before use: Before asserting that schema presence/absence, reconcile preserved evidence or run a separately scoped source/render check. No choice silently made here.
- Current classification: NON-BLOCKING regulatory consolidation and current generic copy; specific schema assertion held unresolved.

### Candidate impact and conservative interim considerations

These interim approaches are D/E product-review options, not legal answers. An unknown must not become a definitive exemption, duty, permission for PDF or prohibition on sending.

| Question | Affected candidates | Potential consequence / specific blocked decision | Possible interim review approach | Future evidence / owner review |
| --- | --- | --- | --- | --- |
| RB-OQ-001 | TRH-EHF-001, TRH-EHF-005 | Definitive automatic goods-versus-services exception logic remains blocked before authoritative interpretation | Represent unresolved service treatment explicitly; seek reviewed case handling rather than a guessed rule | Original required authoritative clarification/review; owner approves scope/policy only after evidence |
| RB-OQ-002 | TRH-EHF-001, TRH-EHF-005 | Definitive service-only low-turnover exemption example or operational rule remains blocked | Keep generic scope/unknown outcome; manual review may be considered; no inferred PDF entitlement | Actual service-only fact patterns and required interpretation; owner review before detailed use |
| RB-OQ-003 | TRH-EHF-001, TRH-EHF-005 | Specific turnover calculation/threshold-crossing algorithm remains blocked | Do not substitute profit/VAT rolling threshold or guess crossing; preserve absent evidence | Appropriate official/specialist calculation guidance and facts; owner accepts reviewed policy before automation |
| RB-OQ-004 | TRH-EHF-001, TRH-EHF-002, TRH-EHF-005 | Definitive entity/cross-reference eligibility classification remains blocked for unverified facts | Distinguish actual verified entity facts from uncertain self-report; use human review if chosen by owner | Current relevant cross-references, entity facts and appropriate review; owner controls supported scope |
| RB-OQ-005 | None; no App candidate expansion | Specific inherited FAQ-schema presence/absence assertion remains unsupported; no App design or legal-scope decision blocked | Do not make that schema assertion; preserve discrepancy without choosing one historical description | Separately scoped source/render evidence if needed; marketing owner reviews resolution, not a legal App gate |

These constraints do not block generic accepted A01/A02 explanations, this handover, or unrelated foundational investigation. They may block a specific detailed implementation/public claim. Provider-specific capabilities, service responsibility, current calculations/numbering and access controls also remain future design evidence—not new resolved regulatory questions or presumed defects.

## 13. Application Repository Review Checklist

For a separately authorized App review, not executed here. Record current behavior/evidence and existing roadmap decisions before accepting a candidate or creating implementation work.

- Confirm the App roadmap owner, scope, prior decisions and existing work; map each candidate to actual work without replacing or renumbering phases.
- Locate tenant authorization boundaries for customer identity, finalized financial documents, submission attempts, incoming responses, exports and retained artifacts.
- Determine customer/seller classification, country and identity handling; separate organisation-number formatting from authority/registry verification.
- Identify actual recipient lookup/discovery integrations, document-type support, evidence timestamps, freshness and absence-versus-failure semantics. Do not choose a provider here.
- Review existing invoice identity/numbering, financial finalization, immutability, credit-note/original integrity and historical reproducibility.
- Review actual quantity, unit-price, discount, VAT-category/amount, currency, rounding and total calculation guarantees; select no replacement algorithm from this document.
- Compare PDF and any structured invoice inputs; identify whether mandatory data/references are complete for actual supported transactions and whether attachments supplement rather than replace fields.
- Determine which relevant dates/rule versions and unresolved facts can be represented; assess uncertainty/manual review rather than form/VAT-only decisions.
- Examine delivery submission/response correlation, authorization, duplicate handling, idempotency, retry and unknown-outcome reconciliation against actual provider semantics.
- Separate transport evidence, business decisions and independent payment/reconciliation observations; identify unsupported/missing provider signals.
- Review financial originals, representations, payloads, validation/delivery evidence and historical records as distinct artifact classes; determine service and responsible-party boundaries.
- Review retrieval/export, integrity detection, authorized access, backup/recovery and cessation behavior; obtain appropriate retention/location advice without assuming universal periods for all artifacts.
- Reconcile 2027/2028/2030 duties and transition expiry with actual supported scope; no legislated date becomes an App launch commitment.
- Preserve RB-OQ-001–004 unresolved until required evidence is available; keep RB-OQ-005 separate and non-regulatory.
- Produce owner-reviewed findings and proposed acceptance scope before any implementation, provider contract, API/schema, migration, infrastructure or roadmap change.

## 14. Handover Acceptance Criteria

This section concerns acceptance of the documentation handover. The24 `TRH-AC-*` checks in §7 are proposed future App review criteria, not passed App tests.

The package is ready for owner review only if all16 mandatory sections, six uniquely named candidates and all20 requested specification items (title plus19 fields) are present; regulatory evidence classes and D/E/F proposals remain distinct; all requirement/source/question references resolve; the four regulatory questions and separate fifth evidence question are preserved verbatim; the sequence is non-binding; candidate approval remains pending; and exactly one file is added with all519 phase-entry files unchanged.

Neither baseline acceptance nor this handover approves application requirements, claims any App criterion has passed, authorizes an EHF product launch or releases R05. Validation of this document and integrity results are recorded in §16. No unresolved legal question is treated as resolved.

## 15. Source and Requirement Traceability Matrix

### How to use the bidirectional trace

Candidate→requirement/source/question/criterion links follow below; requirement→candidate/criterion rows provide the reverse route. Criterion anchors point to explicit D/E proposed checks in §7. Original REG-AUD findings are retained in each specification; all10 historical research questions remain in the inherited requirement records. Every regulatory conclusion in this package is inherited from the accepted baseline, not independently expanded.

All26 requirements have a contextual or functional review connection to an existing candidate; none creates a seventh candidate. In particular consumer/public-procurement/legal-form/foreign/special-sector distinctions (RB-REQ-007/008/009/024/026) serve scope and negative-test context, not independent approval to build all those capabilities. Source-history dates for unrelated amended laws do not create implementation work. Source entries are included for portability, not to force every source into every candidate.

### Candidate → evidence → proposed future criteria

| Candidate | Baseline requirement IDs | Applicable source IDs | Open questions | Proposed future criteria |
| --- | --- | --- | --- | --- |
| TRH-EHF-001 | [RB-REQ-002](#trace-rb-req-002), [RB-REQ-003](#trace-rb-req-003), [RB-REQ-004](#trace-rb-req-004), [RB-REQ-005](#trace-rb-req-005), [RB-REQ-006](#trace-rb-req-006), [RB-REQ-007](#trace-rb-req-007), [RB-REQ-008](#trace-rb-req-008), [RB-REQ-009](#trace-rb-req-009), [RB-REQ-010](#trace-rb-req-010), [RB-REQ-011](#trace-rb-req-011), [RB-REQ-012](#trace-rb-req-012), [RB-REQ-013](#trace-rb-req-013), [RB-REQ-019](#trace-rb-req-019), [RB-REQ-024](#trace-rb-req-024), [RB-REQ-026](#trace-rb-req-026) | LEG-001, LEG-002, LEG-003, LEG-004, LEG-005, LEG-006, LEG-007, REF-001, REF-002C, REF-003, TECH-003, TECH-001, TECH-004 | RB-OQ-001, RB-OQ-002, RB-OQ-003, RB-OQ-004 | [TRH-AC-001-01](#trh-ac-001-01), [TRH-AC-001-02](#trh-ac-001-02), [TRH-AC-001-03](#trh-ac-001-03), [TRH-AC-001-04](#trh-ac-001-04) |
| TRH-EHF-002 | [RB-REQ-003](#trace-rb-req-003), [RB-REQ-014](#trace-rb-req-014), [RB-REQ-017](#trace-rb-req-017), [RB-REQ-018](#trace-rb-req-018) | LEG-004, LEG-005, LEG-007, TECH-001, TECH-002, TECH-003, TECH-004 | RB-OQ-004 | [TRH-AC-002-01](#trh-ac-002-01), [TRH-AC-002-02](#trh-ac-002-02), [TRH-AC-002-03](#trh-ac-002-03), [TRH-AC-002-04](#trh-ac-002-04) |
| TRH-EHF-003 | [RB-REQ-001](#trace-rb-req-001), [RB-REQ-005](#trace-rb-req-005), [RB-REQ-014](#trace-rb-req-014), [RB-REQ-015](#trace-rb-req-015), [RB-REQ-016](#trace-rb-req-016), [RB-REQ-022](#trace-rb-req-022), [RB-REQ-025](#trace-rb-req-025) | LEG-001, LEG-002, LEG-004, LEG-007, TECH-001, TECH-002, TECH-003, TECH-004, TECH-005 | None directly; unresolved product/provider/design evidence as specified in §7 | [TRH-AC-003-01](#trh-ac-003-01), [TRH-AC-003-02](#trh-ac-003-02), [TRH-AC-003-03](#trh-ac-003-03), [TRH-AC-003-04](#trh-ac-003-04) |
| TRH-EHF-004 | [RB-REQ-023](#trace-rb-req-023), [RB-REQ-025](#trace-rb-req-025) | TECH-005, TECH-004, LEG-007 | None directly; unresolved product/provider/design evidence as specified in §7 | [TRH-AC-004-01](#trh-ac-004-01), [TRH-AC-004-02](#trh-ac-004-02), [TRH-AC-004-03](#trh-ac-004-03), [TRH-AC-004-04](#trh-ac-004-04) |
| TRH-EHF-005 | [RB-REQ-002](#trace-rb-req-002), [RB-REQ-004](#trace-rb-req-004), [RB-REQ-005](#trace-rb-req-005), [RB-REQ-006](#trace-rb-req-006), [RB-REQ-010](#trace-rb-req-010), [RB-REQ-011](#trace-rb-req-011), [RB-REQ-012](#trace-rb-req-012), [RB-REQ-017](#trace-rb-req-017), [RB-REQ-018](#trace-rb-req-018), [RB-REQ-019](#trace-rb-req-019), [RB-REQ-020](#trace-rb-req-020), [RB-REQ-026](#trace-rb-req-026) | LEG-001, LEG-002, LEG-003, LEG-004, LEG-005, LEG-006, LEG-007, REF-001, REF-002C | RB-OQ-001, RB-OQ-002, RB-OQ-003, RB-OQ-004 | [TRH-AC-005-01](#trh-ac-005-01), [TRH-AC-005-02](#trh-ac-005-02), [TRH-AC-005-03](#trh-ac-005-03), [TRH-AC-005-04](#trh-ac-005-04) |
| TRH-EHF-006 | [RB-REQ-011](#trace-rb-req-011), [RB-REQ-020](#trace-rb-req-020), [RB-REQ-021](#trace-rb-req-021), [RB-REQ-022](#trace-rb-req-022) | LEG-001, LEG-002, LEG-004, LEG-005, TECH-004 | None directly; unresolved product/provider/design evidence as specified in §7 | [TRH-AC-006-01](#trh-ac-006-01), [TRH-AC-006-02](#trh-ac-006-02), [TRH-AC-006-03](#trh-ac-006-03), [TRH-AC-006-04](#trh-ac-006-04) |

### Baseline requirement → candidate → proposed future criteria

| Requirement | Candidate review connection | Proposed future criteria | Scope note |
| --- | --- | --- | --- |
| RB-REQ-001 — Structured electronic invoice definition | TRH-EHF-003 | [TRH-AC-003-01](#trh-ac-003-01), [TRH-AC-003-03](#trh-ac-003-03) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-002 — B2B issuing duty | TRH-EHF-001, TRH-EHF-005 | [TRH-AC-001-01](#trh-ac-001-01), [TRH-AC-001-03](#trh-ac-001-03), [TRH-AC-001-04](#trh-ac-001-04), [TRH-AC-005-01](#trh-ac-005-01), [TRH-AC-005-03](#trh-ac-005-03), [TRH-AC-005-04](#trh-ac-005-04) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-003 — Practical recipient-registration qualification | TRH-EHF-001, TRH-EHF-002 | [TRH-AC-001-01](#trh-ac-001-01), [TRH-AC-001-03](#trh-ac-001-03), [TRH-AC-002-01](#trh-ac-002-01), [TRH-AC-002-02](#trh-ac-002-02), [TRH-AC-002-03](#trh-ac-002-03), [TRH-AC-002-04](#trh-ac-002-04) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-004 — Separate electronic-receipt deadline | TRH-EHF-001, TRH-EHF-005 | [TRH-AC-001-02](#trh-ac-001-02), [TRH-AC-001-04](#trh-ac-001-04), [TRH-AC-005-01](#trh-ac-005-01), [TRH-AC-005-03](#trh-ac-005-03), [TRH-AC-005-04](#trh-ac-005-04) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-005 — Approved invoice and self-billing formats | TRH-EHF-001, TRH-EHF-003, TRH-EHF-005 | [TRH-AC-001-02](#trh-ac-001-02), [TRH-AC-003-01](#trh-ac-003-01), [TRH-AC-003-04](#trh-ac-003-04), [TRH-AC-005-01](#trh-ac-005-01) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-006 — Agreement for alternative-format transition | TRH-EHF-001, TRH-EHF-005 | [TRH-AC-001-02](#trh-ac-001-02), [TRH-AC-001-03](#trh-ac-001-03), [TRH-AC-001-04](#trh-ac-001-04), [TRH-AC-005-01](#trh-ac-005-01), [TRH-AC-005-04](#trh-ac-005-04) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-007 — B2C and conditional PDF suitability | TRH-EHF-001 | [TRH-AC-001-01](#trh-ac-001-01) | Context/eligibility distinction; no separate capability approval |
| RB-REQ-008 — Existing B2G procurement regime | TRH-EHF-001 | [TRH-AC-001-01](#trh-ac-001-01) | Context/eligibility distinction; no separate capability approval |
| RB-REQ-009 — Legal form is not a complete scope test | TRH-EHF-001 | [TRH-AC-001-01](#trh-ac-001-01), [TRH-AC-001-03](#trh-ac-001-03) | Context/eligibility distinction; no separate capability approval |
| RB-REQ-010 — Low-turnover exception: literal eligibility and limited operation | TRH-EHF-001, TRH-EHF-005 | [TRH-AC-001-02](#trh-ac-001-02), [TRH-AC-001-03](#trh-ac-001-03), [TRH-AC-001-04](#trh-ac-001-04), [TRH-AC-005-01](#trh-ac-005-01), [TRH-AC-005-02](#trh-ac-005-02) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-011 — Retained duties under low-turnover exception | TRH-EHF-001, TRH-EHF-005, TRH-EHF-006 | [TRH-AC-001-02](#trh-ac-001-02), [TRH-AC-005-01](#trh-ac-005-01), [TRH-AC-006-01](#trh-ac-006-01), [TRH-AC-006-03](#trh-ac-006-03), [TRH-AC-006-04](#trh-ac-006-04) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-012 — Calendar-year threshold crossing | TRH-EHF-001, TRH-EHF-005 | [TRH-AC-001-02](#trh-ac-001-02), [TRH-AC-005-01](#trh-ac-005-01), [TRH-AC-005-02](#trh-ac-005-02) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-013 — Individual dispensation is case-specific | TRH-EHF-001 | [TRH-AC-001-02](#trh-ac-001-02), [TRH-AC-001-03](#trh-ac-001-03) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-014 — Format and system-to-system transmission are separate | TRH-EHF-002, TRH-EHF-003 | [TRH-AC-002-02](#trh-ac-002-02), [TRH-AC-003-02](#trh-ac-003-02) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-015 — Mandatory structured invoice information | TRH-EHF-003 | [TRH-AC-003-01](#trh-ac-003-01), [TRH-AC-003-02](#trh-ac-003-02) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-016 — Supplementary attachments | TRH-EHF-003 | [TRH-AC-003-02](#trh-ac-003-02) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-017 — Bookkeeping buyer identification in 2028 | TRH-EHF-002, TRH-EHF-005 | [TRH-AC-002-01](#trh-ac-002-01), [TRH-AC-002-04](#trh-ac-002-04), [TRH-AC-005-01](#trh-ac-005-01), [TRH-AC-005-04](#trh-ac-005-04) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-018 — Forwarding sales document to bookkeeping buyer | TRH-EHF-002, TRH-EHF-005 | [TRH-AC-002-01](#trh-ac-002-01), [TRH-AC-002-04](#trh-ac-002-04), [TRH-AC-005-01](#trh-ac-005-01), [TRH-AC-005-04](#trh-ac-005-04) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-019 — Digital bookkeeping in 2030 | TRH-EHF-001, TRH-EHF-005 | [TRH-AC-001-02](#trh-ac-001-02), [TRH-AC-001-04](#trh-ac-001-04), [TRH-AC-005-01](#trh-ac-005-01), [TRH-AC-005-03](#trh-ac-005-03), [TRH-AC-005-04](#trh-ac-005-04) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-020 — Electronic availability exception removed in 2027 | TRH-EHF-005, TRH-EHF-006 | [TRH-AC-005-01](#trh-ac-005-01), [TRH-AC-005-03](#trh-ac-005-03), [TRH-AC-005-04](#trh-ac-005-04), [TRH-AC-006-02](#trh-ac-006-02), [TRH-AC-006-04](#trh-ac-006-04) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-021 — Availability after cessation | TRH-EHF-006 | [TRH-AC-006-02](#trh-ac-006-02), [TRH-AC-006-04](#trh-ac-006-04) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-022 — Original electronic-invoice format retention | TRH-EHF-003, TRH-EHF-006 | [TRH-AC-003-03](#trh-ac-003-03), [TRH-AC-003-04](#trh-ac-003-04), [TRH-AC-006-01](#trh-ac-006-01), [TRH-AC-006-03](#trh-ac-006-03), [TRH-AC-006-04](#trh-ac-006-04) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-023 — Transmission, business decision and payment separation | TRH-EHF-004 | [TRH-AC-004-01](#trh-ac-004-01), [TRH-AC-004-02](#trh-ac-004-02), [TRH-AC-004-03](#trh-ac-004-03), [TRH-AC-004-04](#trh-ac-004-04) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-024 — Foreign bookkeeping parties and group transactions | TRH-EHF-001 | [TRH-AC-001-01](#trh-ac-001-01) | Context/eligibility distinction; no separate capability approval |
| RB-REQ-025 — Structured processing and validation do not verify the sale | TRH-EHF-003, TRH-EHF-004 | [TRH-AC-003-01](#trh-ac-003-01), [TRH-AC-003-03](#trh-ac-003-03), [TRH-AC-003-04](#trh-ac-003-04), [TRH-AC-004-01](#trh-ac-004-01), [TRH-AC-004-03](#trh-ac-004-03), [TRH-AC-004-04](#trh-ac-004-04) | Inherited scoped motivation; criteria remain D/E proposals |
| RB-REQ-026 — Other specific regulatory exceptions | TRH-EHF-001, TRH-EHF-005 | [TRH-AC-001-01](#trh-ac-001-01), [TRH-AC-005-01](#trh-ac-005-01), [TRH-AC-005-02](#trh-ac-005-02) | Context/eligibility distinction; no separate capability approval |

### Source → requirement → candidate → proposed criteria

This reverse view maps motivation, not proof that D/E criteria are legally mandated. Only sources actually cited by an inherited requirement are used; original contextual references remain described separately.

| Source ID | Applicable inherited requirement IDs | Candidate review connections | Proposed future criteria |
| --- | --- | --- | --- |
| LEG-001 | RB-REQ-001, RB-REQ-002, RB-REQ-004, RB-REQ-006, RB-REQ-007, RB-REQ-011, RB-REQ-013, RB-REQ-019, RB-REQ-022 | TRH-EHF-001, TRH-EHF-003, TRH-EHF-005, TRH-EHF-006 | TRH-AC-001-01, TRH-AC-001-02, TRH-AC-001-03, TRH-AC-001-04, TRH-AC-003-01, TRH-AC-003-03, TRH-AC-003-04, TRH-AC-005-01, TRH-AC-005-03, TRH-AC-005-04, TRH-AC-006-01, TRH-AC-006-03, TRH-AC-006-04 |
| LEG-002 | RB-REQ-002, RB-REQ-004, RB-REQ-019, RB-REQ-022 | TRH-EHF-001, TRH-EHF-003, TRH-EHF-005, TRH-EHF-006 | TRH-AC-001-01, TRH-AC-001-02, TRH-AC-001-03, TRH-AC-001-04, TRH-AC-003-03, TRH-AC-003-04, TRH-AC-005-01, TRH-AC-005-03, TRH-AC-005-04, TRH-AC-006-01, TRH-AC-006-03, TRH-AC-006-04 |
| LEG-003 | RB-REQ-004 | TRH-EHF-001, TRH-EHF-005 | TRH-AC-001-02, TRH-AC-001-04, TRH-AC-005-01, TRH-AC-005-03, TRH-AC-005-04 |
| LEG-004 | RB-REQ-002, RB-REQ-004, RB-REQ-005, RB-REQ-006, RB-REQ-009, RB-REQ-010, RB-REQ-011, RB-REQ-012, RB-REQ-017, RB-REQ-018, RB-REQ-019, RB-REQ-020, RB-REQ-021, RB-REQ-026 | TRH-EHF-001, TRH-EHF-002, TRH-EHF-003, TRH-EHF-005, TRH-EHF-006 | TRH-AC-001-01, TRH-AC-001-02, TRH-AC-001-03, TRH-AC-001-04, TRH-AC-002-01, TRH-AC-002-04, TRH-AC-003-01, TRH-AC-003-04, TRH-AC-005-01, TRH-AC-005-02, TRH-AC-005-03, TRH-AC-005-04, TRH-AC-006-01, TRH-AC-006-02, TRH-AC-006-03, TRH-AC-006-04 |
| LEG-005 | RB-REQ-002, RB-REQ-003, RB-REQ-006, RB-REQ-007, RB-REQ-017, RB-REQ-018, RB-REQ-019, RB-REQ-020, RB-REQ-026 | TRH-EHF-001, TRH-EHF-002, TRH-EHF-005, TRH-EHF-006 | TRH-AC-001-01, TRH-AC-001-02, TRH-AC-001-03, TRH-AC-001-04, TRH-AC-002-01, TRH-AC-002-02, TRH-AC-002-03, TRH-AC-002-04, TRH-AC-005-01, TRH-AC-005-02, TRH-AC-005-03, TRH-AC-005-04, TRH-AC-006-02, TRH-AC-006-04 |
| LEG-006 | RB-REQ-006, RB-REQ-007, RB-REQ-010, RB-REQ-013, RB-REQ-024, RB-REQ-026 | TRH-EHF-001, TRH-EHF-005 | TRH-AC-001-01, TRH-AC-001-02, TRH-AC-001-03, TRH-AC-001-04, TRH-AC-005-01, TRH-AC-005-02, TRH-AC-005-04 |
| LEG-007 | RB-REQ-002, RB-REQ-003, RB-REQ-009, RB-REQ-014, RB-REQ-015, RB-REQ-016, RB-REQ-024 | TRH-EHF-001, TRH-EHF-002, TRH-EHF-003, TRH-EHF-005 | TRH-AC-001-01, TRH-AC-001-03, TRH-AC-001-04, TRH-AC-002-01, TRH-AC-002-02, TRH-AC-002-03, TRH-AC-002-04, TRH-AC-003-01, TRH-AC-003-02, TRH-AC-005-01, TRH-AC-005-03, TRH-AC-005-04 |
| TECH-001 | RB-REQ-001, RB-REQ-005, RB-REQ-014 | TRH-EHF-001, TRH-EHF-002, TRH-EHF-003, TRH-EHF-005 | TRH-AC-001-02, TRH-AC-002-02, TRH-AC-003-01, TRH-AC-003-02, TRH-AC-003-03, TRH-AC-003-04, TRH-AC-005-01 |
| TECH-002 | RB-REQ-014 | TRH-EHF-002, TRH-EHF-003 | TRH-AC-002-02, TRH-AC-003-02 |
| TECH-003 | RB-REQ-008, RB-REQ-014 | TRH-EHF-001, TRH-EHF-002, TRH-EHF-003 | TRH-AC-001-01, TRH-AC-002-02, TRH-AC-003-02 |
| TECH-004 | RB-REQ-001, RB-REQ-005, RB-REQ-014, RB-REQ-015, RB-REQ-016, RB-REQ-022, RB-REQ-025 | TRH-EHF-001, TRH-EHF-002, TRH-EHF-003, TRH-EHF-004, TRH-EHF-005, TRH-EHF-006 | TRH-AC-001-02, TRH-AC-002-02, TRH-AC-003-01, TRH-AC-003-02, TRH-AC-003-03, TRH-AC-003-04, TRH-AC-004-01, TRH-AC-004-03, TRH-AC-004-04, TRH-AC-005-01, TRH-AC-006-01, TRH-AC-006-03, TRH-AC-006-04 |
| TECH-005 | RB-REQ-023, RB-REQ-025 | TRH-EHF-003, TRH-EHF-004 | TRH-AC-003-01, TRH-AC-003-03, TRH-AC-003-04, TRH-AC-004-01, TRH-AC-004-02, TRH-AC-004-03, TRH-AC-004-04 |
| REF-001 | RB-REQ-009, RB-REQ-010 | TRH-EHF-001, TRH-EHF-005 | TRH-AC-001-01, TRH-AC-001-02, TRH-AC-001-03, TRH-AC-001-04, TRH-AC-005-01, TRH-AC-005-02 |
| REF-002C | RB-REQ-009, RB-REQ-010 | TRH-EHF-001, TRH-EHF-005 | TRH-AC-001-01, TRH-AC-001-02, TRH-AC-001-03, TRH-AC-001-04, TRH-AC-005-01, TRH-AC-005-02 |
| REF-003 | RB-REQ-008 | TRH-EHF-001 | TRH-AC-001-01 |

### Open question → candidate → proposed criteria

| Question | Candidate review connection | Affected proposed criteria / constraint |
| --- | --- | --- |
| RB-OQ-001 | TRH-EHF-001, TRH-EHF-005 | TRH-AC-001-01/02/03/04; TRH-AC-005-02 — preserve unresolved service scope, not a decided rule |
| RB-OQ-002 | TRH-EHF-001, TRH-EHF-005 | TRH-AC-001-01/02/03/04; TRH-AC-005-02 — preserve service-only unknown cases |
| RB-OQ-003 | TRH-EHF-001, TRH-EHF-005 | TRH-AC-001-01/02/03/04; TRH-AC-005-02 — no unverified turnover computation |
| RB-OQ-004 | TRH-EHF-001, TRH-EHF-002, TRH-EHF-005 | TRH-AC-001-01/02/03/04; TRH-AC-002-01/04; TRH-AC-005-02 — actual entity facts remain to be reviewed |
| RB-OQ-005 | None | No App criterion; do not assert disputed marketing schema fact until separately evidenced |

### Inherited bounded requirement records

Copied field values below preserve the controlling baseline’s supported conclusions, temporal limits, conditions and unresolved dependencies. References such as “see§6” or shortened requirement numbers inside those verbatim values refer to the source baseline; the complete normalized IDs are these record headings. This package supplies the English bounded conclusions for independent review, not a substitute for checking the underlying legal/technical sources before detailed implementation. No new eligibility determination or interpretation is added.

<a id="trace-rb-req-001"></a>

#### RB-REQ-001 — Structured electronic invoice definition

- Exact supported conclusion: A qualifying electronic invoice is structured and suitable for automated accounting-system processing; being digitally sent does not itself establish this.
- Effective date / temporal boundary: 2027-01-01 (new statutory definition).
- Transaction/entity scope: Sales documents within the electronic-invoice rule.
- Preconditions: Assess format and automated-processing suitability separately from the underlying sale.
- Exceptions / transition: Approved formats/transition remain separately applicable.
- Source IDs / provisions: LEG-001 PartI §3 nr.3; TECH-001; TECH-004 §§14/15.
- Evidence classification: Statute + technical standard/guidance.
- Remaining limitations: Definition is not a transaction eligibility or Jobbleder compliance certification.
- Historical traceability: RB-04, RB-07; REG-AUD-017, REG-AUD-018.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-002"></a>

#### RB-REQ-002 — B2B issuing duty

- Exact supported conclusion: Documentation of sales of goods/services to other bookkeeping-obligated parties must be issued electronically within the new rule.
- Effective date / temporal boundary: 2027-01-01.
- Transaction/entity scope: Bookkeeping-obligated seller selling to another bookkeeping-obligated party.
- Preconditions: Party obligations and transaction must be assessed; apply003 for practical transition.
- Exceptions / transition: Automatic exceptions, agreed qualifying transitional formats and granted individual dispensation.
- Source IDs / provisions: LEG-001 PartI §10 second/fourth; LEG-002 commencement; LEG-004/005/007.
- Evidence classification: Statute + regulations; administrative applicability interpretation separate.
- Remaining limitations: Do not infer legal scope solely from company form or recipient assertion.
- Historical traceability: RB-01, RB-02, RB-03; REG-AUD-001, REG-AUD-002, REG-AUD-005.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-003"></a>

#### RB-REQ-003 — Practical recipient-registration qualification

- Exact supported conclusion: Skatteetaten describes pre-2030 issuing applicability where the bookkeeping buyer has receiving functionality, specified as ELMA or another equivalent Peppol-approved SMP registration.
- Effective date / temporal boundary: 2027-01-01 through 2029-12-31 practical transition.
- Transaction/entity scope: Bookkeeping buyer/recipient in guidance.
- Preconditions: Check registration and supported receiving capability/document type; preserve agreed-format transition.
- Exceptions / transition: Exceptions, transition and granted dispensation still matter.
- Source IDs / provisions: LEG-005 electronic-invoicing heading; LEG-007 introduction.
- Evidence classification: Administrative interpretation, not literal new statutory ELMA clause.
- Remaining limitations: Registration is not the sole legal test; no requirement that every permitted format exclusively uses Peppol.
- Historical traceability: RB-01, RB-02; REG-AUD-002, REG-AUD-025.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-004"></a>

#### RB-REQ-004 — Separate electronic-receipt deadline

- Exact supported conclusion: The receipt provision commences with the new law in 2027, but fulfilment is allowed by 1 January 2030 under the separate transitional regulation.
- Effective date / temporal boundary: Commencement2027-01-01; fulfilment2030-01-01.
- Transaction/entity scope: Bookkeeping parties receiving purchase documentation from other bookkeeping parties.
- Preconditions: Apply relevant receipt exceptions when future-effective.
- Exceptions / transition: §1-1/§1-2 receipt exceptions; any applicable granted relief.
- Source IDs / provisions: LEG-001 §10 second; LEG-002; LEG-003 §1/PartII; LEG-004 PartII.
- Evidence classification: Statute + binding commencement/transitional regulations.
- Remaining limitations: Not a Jobbleder inbound-feature promise.
- Historical traceability: RB-01; REG-AUD-001, REG-AUD-004.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-005"></a>

#### RB-REQ-005 — Approved invoice and self-billing formats

- Exact supported conclusion: Approved standards are EHF Fakturering, Peppol BIS Billing, EHF Selvfakturering and Peppol BIS Self-Billing, all version 3.0 or newer. Relevant technical specifications support invoice/credit-note documents.
- Effective date / temporal boundary: 2027-01-01.
- Transaction/entity scope: Electronic sales documents; self-billing where applicable.
- Preconditions: Use the appropriate format/process and required information.
- Exceptions / transition: Agreed qualifying alternative structured formats during 2027–2029; statutory exceptions or granted dispensation.
- Source IDs / provisions: LEG-004 §5-2-9 new second/PartII; TECH-001; TECH-004 §§5.6/6/14.
- Evidence classification: Binding regulation + technical standard/guidance.
- Remaining limitations: Do not imply self-billing applies to every sale or any XML satisfies the standard.
- Historical traceability: RB-04; REG-AUD-003, REG-AUD-017.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-006"></a>

#### RB-REQ-006 — Agreement for alternative-format transition

- Exact supported conclusion: Parties may agree another qualifying electronic invoice format from 1 January 2027 through 31 December 2029. The format must retain §3 nr.3 structured/automated-processing properties; EDIFACT and E2B are guidance examples.
- Effective date / temporal boundary: 2027-01-01 through 2029-12-31 inclusive.
- Transaction/entity scope: Parties using formats other than the listed approved standards.
- Preconditions: Agreement plus qualifying structured format; assess applicable transmission conditions.
- Exceptions / transition: No application needed for this transition; not permission for ordinary PDF.
- Source IDs / provisions: LEG-004 PartII transition to §5-2-9; LEG-001 §3 nr.3; LEG-005; LEG-006 §5.2.
- Evidence classification: Binding regulation/statute + administrative examples.
- Remaining limitations: Transition does not waive mandatory content or equate all email attachments with system transfer.
- Historical traceability: RB-04, RB-06; REG-AUD-003.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-007"></a>

#### RB-REQ-007 — B2C and conditional PDF suitability

- Exact supported conclusion: The new B2B duty does not itself apply to consumers acting privately. Ordinary PDF can remain appropriate where structured invoicing is not required and other invoice rules are met.
- Effective date / temporal boundary: New B2B rule2027-01-01; other duties continue.
- Transaction/entity scope: B2C or other cases outside the applicable electronic-format duty.
- Preconditions: Correct transaction classification and remaining documentation rules.
- Exceptions / transition: No general PDF prohibition; no blanket exemption from invoice requirements.
- Source IDs / provisions: LEG-001 §10 second; LEG-005 PDF/transition; LEG-006 §5.2.
- Evidence classification: Statute + administrative explanation.
- Remaining limitations: Not a certification of any individual PDF or every customer case.
- Historical traceability: RB-03, RB-04; REG-AUD-005, REG-AUD-009, REG-AUD-010, REG-AUD-014.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-008"></a>

#### RB-REQ-008 — Existing B2G procurement regime

- Exact supported conclusion: Public procurement already has a separate electronic-invoice/credit-note regime; EHF/Peppol BIS scope must be assessed independently of the new private-sector timeline.
- Effective date / temporal boundary: Existing regime before 2027; no new commencement date inferred.
- Transaction/entity scope: Public buyers and relevant procurement transactions.
- Preconditions: Check applicable procurement agreement, references and format.
- Exceptions / transition: Do not infer every public-sector transaction or procurement amount from the general guidance alone.
- Source IDs / provisions: REF-003 Elektronisk faktura og betaling; TECH-003 national context.
- Evidence classification: Official public-sector implementation guidance.
- Remaining limitations: Full procurement threshold/case coverage not verified in accepted audit.
- Historical traceability: RB-03; REG-AUD-005.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-009"></a>

#### RB-REQ-009 — Legal form is not a complete scope test

- Exact supported conclusion: ENK is not automatically exempt. AS/ASA are accounting-obligated under regnskapsloven §1-2 and cannot use the low-turnover §1-2 exception merely due to low turnover; transaction and other relief still require assessment.
- Effective date / temporal boundary: Future exception2027-01-01; related existing cross-references.
- Transaction/entity scope: ENK/AS/ASA and other entities covered by the cross-references.
- Preconditions: Assess bookkeeping/accounting/tax-return obligations and actual sale/buyer.
- Exceptions / transition: All cumulative exclusions in 010 apply; do not infer identical duties for all AS transactions.
- Source IDs / provisions: LEG-004 future §1-2; REF-001 §1-2; REF-002C §8-2-1(2); LEG-007 introduction.
- Evidence classification: Binding regulatory/statutory cross-references + administrative scope.
- Remaining limitations: Entity-specific eligibility remains RB-OQ-004.
- Historical traceability: RB-02, RB-05; REG-AUD-004, REG-AUD-022.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-010"></a>

#### RB-REQ-010 — Low-turnover exception: literal eligibility and limited operation

- Exact supported conclusion: Future §1-2 concerns §8-2 income-tax-return-obligated parties with calendar-year turnover not exceeding NOK50,000, subject to accounting/VAT and §8-2-1(2) exclusions. It includes multiple distinct exemptions; its issuing sentence literally refers to sales of goods and existing invoicing-system functionality.
- Effective date / temporal boundary: 2027-01-01 except receipt sentence2030-01-01.
- Transaction/entity scope: Only parties satisfying the full provision and cross-references.
- Preconditions: All conditions cumulative; equality is included; do not replace turnover with profit or rolling VAT threshold.
- Exceptions / transition: Accounting-obligated and VAT-return-obligated parties and additional REF-002C exclusions do not qualify; see§6 exact text.
- Source IDs / provisions: LEG-004 future §1-2/PartII; LEG-006 §5.2; REF-001/002C.
- Evidence classification: Binding regulation/cross-references; administrative no-application explanation.
- Remaining limitations: Goods/services, service-only cases, calculation and individual eligibility unresolved in RB-OQ-001–004.
- Historical traceability: RB-05, RB-06; REG-AUD-004, REG-AUD-022.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-011"></a>

#### RB-REQ-011 — Retained duties under low-turnover exception

- Exact supported conclusion: The §1-2 exception from §§5–9 and §13b does not abolish documentation under §§10/11 and chapters 5/6/8 or storage under §13 and chapters 7/8. Receipt relief and conditional issuing treatment are separate.
- Effective date / temporal boundary: 2027-01-01; receipt sentence2030-01-01; digital-bookkeeping rule2030.
- Transaction/entity scope: Qualifying §1-2 businesses only.
- Preconditions: Meet full010 eligibility; read each obligation separately.
- Exceptions / transition: Specific relief only; no blanket exemption from bookkeeping/documentation/storage.
- Source IDs / provisions: LEG-004 future §1-2 first paragraph; LEG-001 §§7/10/13.
- Evidence classification: Binding regulation/statute.
- Remaining limitations: No product eligibility automation or application of goods sentence to services by inference.
- Historical traceability: RB-05; REG-AUD-004, REG-AUD-022.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-012"></a>

#### RB-REQ-012 — Calendar-year threshold crossing

- Exact supported conclusion: If turnover exceeds NOK50,000 in the calendar year, the future §1-2 first-paragraph exception ends from the point of crossing.
- Effective date / temporal boundary: 2027-01-01 onwards within applicable calendar year.
- Transaction/entity scope: Parties that actually qualified for §1-2.
- Preconditions: Determine actual applicable turnover and crossing time.
- Exceptions / transition: No inference that a company initially excluded can qualify merely by remaining below threshold.
- Source IDs / provisions: LEG-004 future §1-2 second paragraph.
- Evidence classification: Binding regulation.
- Remaining limitations: RB-OQ-003/004; no invented computation method or retroactive rule.
- Historical traceability: RB-05; REG-AUD-022.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-013"></a>

#### RB-REQ-013 — Individual dispensation is case-specific

- Exact supported conclusion: Automatic exceptions and qualifying transitional formats require no application when conditions hold. Individual format dispensation needs application and concrete assessment; existing PDF use normally is insufficient.
- Effective date / temporal boundary: Guidance issued2026-10-02; reform2027; examples time-limited.
- Transaction/entity scope: Applicant under §10 fourth paragraph.
- Preconditions: Document specific grounds; closure-by 30 June 2027, bespoke ERP contract in 2026 completed in 2027, or documented foreign-system adaptation are possible guidance examples.
- Exceptions / transition: Examples are not grants; foreign example exceptionally longer; not a common grace period.
- Source IDs / provisions: LEG-001 §10 fourth; LEG-006 §§5.1–5.3.
- Evidence classification: Statutory power + administrative practice.
- Remaining limitations: No individual application/outcome verified; specialist advice separate.
- Historical traceability: RB-06; REG-AUD-004, REG-AUD-024, REG-AUD-026.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-014"></a>

#### RB-REQ-014 — Format and system-to-system transmission are separate

- Exact supported conclusion: Technical ability to attach XML to email does not establish compliance. Guidance requires suitable automated system-to-system transfer directly or through access points. EHF structures data; Peppol provides an exchange framework/network.
- Effective date / temporal boundary: Guidance2026-12-01 interpreting2027 requirements; framework technical.
- Transaction/entity scope: Electronic invoicing within applicable scope.
- Preconditions: Appropriate format plus compliant exchange and receiving capability.
- Exceptions / transition: Preserve legally agreed alternative formats; do not assert all lawful exchange is exclusively Peppol.
- Source IDs / provisions: LEG-007 email heading; TECH-001/002/003; TECH-004 §14.
- Evidence classification: Administrative interpretation + technical guidance/standard.
- Remaining limitations: No certification of an actual provider or transport implementation.
- Historical traceability: RB-04; REG-AUD-017, REG-AUD-018, REG-AUD-024, REG-AUD-025.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-015"></a>

#### RB-REQ-015 — Mandatory structured invoice information

- Exact supported conclusion: All mandatory bookkeeping invoice information must be in the electronic invoice itself; referring to another-format attachment cannot replace required structured content.
- Effective date / temporal boundary: Guidance2026-12-01; applicable2027 rule.
- Transaction/entity scope: Electronic invoice under the new duty.
- Preconditions: Identify the actual mandatory content for the transaction.
- Exceptions / transition: Supplementary attachments allowed only as supplements under016.
- Source IDs / provisions: LEG-007 PDF-supplement heading; TECH-004 §7.2.10.
- Evidence classification: Administrative interpretation + technical standard.
- Remaining limitations: Not an exhaustive invoice-field inventory or guarantee generated data is correct.
- Historical traceability: RB-07; REG-AUD-018, REG-AUD-021.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-016"></a>

#### RB-REQ-016 — Supplementary attachments

- Exact supported conclusion: Time records or other work documentation may supplement the invoice if format/systems support them; they cannot substitute mandatory invoice content.
- Effective date / temporal boundary: Applicable document/format support;2027 duty where applicable.
- Transaction/entity scope: Supplementary documents accompanying structured invoices.
- Preconditions: System/format support and complete mandatory invoice data.
- Exceptions / transition: No general right to move mandatory fields solely into PDF.
- Source IDs / provisions: LEG-007 PDF-supplement heading; TECH-004 §7.2.10.
- Evidence classification: Administrative interpretation + technical standard.
- Remaining limitations: No claim that every attachment type or every system supports it.
- Historical traceability: RB-07; REG-AUD-018, REG-AUD-021, REG-AUD-024.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-017"></a>

#### RB-REQ-017 — Bookkeeping buyer identification in 2028

- Exact supported conclusion: At sale to a bookkeeping buyer, the buyer organisation number must always be stated from 2028; the regulation also specifies MVA suffix for its stated buyer case.
- Effective date / temporal boundary: 2028-01-01.
- Transaction/entity scope: §5-1-2 first paragraph second/third-sentence cases.
- Preconditions: Distinguish organisation identifier, applicable registration and conditional suffix.
- Exceptions / transition: Consumer does not acquire organisation number merely because of this rule.
- Source IDs / provisions: LEG-004 §5-1-2/PartII; LEG-005 buyer-number heading.
- Evidence classification: Binding regulation + administrative summary.
- Remaining limitations: Do not broaden conditional MVA sentence beyond its cited case.
- Historical traceability: RB-01, RB-02; REG-AUD-019.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-018"></a>

#### RB-REQ-018 — Forwarding sales document to bookkeeping buyer

- Exact supported conclusion: From 2028 the sales document must be forwarded to the bookkeeping buyer; the former agreement-based non-forwarding alternative does not apply to that buyer case.
- Effective date / temporal boundary: 2028-01-01.
- Transaction/entity scope: Bookkeeping buyers; distinguish other buyers.
- Preconditions: Read §5-2-1 fourth paragraph; electronic-issue rule already entails transfer in its applicable cases.
- Exceptions / transition: Other-buyer written signed agreement/statutory alternatives remain as stated in regulation.
- Source IDs / provisions: LEG-004 §5-2-1 fourth/PartII; LEG-005 forwarding heading.
- Evidence classification: Binding regulation + administrative explanation.
- Remaining limitations: No new interpretation of every existing distribution requirement.
- Historical traceability: RB-01; REG-AUD-019.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-019"></a>

#### RB-REQ-019 — Digital bookkeeping in 2030

- Exact supported conclusion: Bookkeeping must take place in an electronic accounting system from 2030, unless a regulatory or individual exception applies. This is separate from invoice issue/receipt and availability.
- Effective date / temporal boundary: 2030-01-01.
- Transaction/entity scope: Bookkeeping-obligated parties within the rule.
- Preconditions: Assess system definition and entity applicability separately.
- Exceptions / transition: Regulatory/individual exceptions; qualified §1-2 scope retained.
- Source IDs / provisions: LEG-001 §3nr.2/§7fourth; LEG-002; LEG-004/005.
- Evidence classification: Binding statute/commencement + administrative summary.
- Remaining limitations: No accounting-system conformity assessment or App inspection.
- Historical traceability: RB-01; REG-AUD-001, REG-AUD-020.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-020"></a>

#### RB-REQ-020 — Electronic availability exception removed in 2027

- Exact supported conclusion: The former under-NOK5million turnover exception to electronic availability is removed from 2027; §7-8 reference is updated. This concerns electronically recorded accounting information/standardized reproduction, not commencing digital bookkeeping for everyone in 2027.
- Effective date / temporal boundary: 2027-01-01.
- Transaction/entity scope: Relevant electronic accounting-data availability obligations under §13b.
- Preconditions: Distinguish availability from bookkeeping method and original-format invoice retention.
- Exceptions / transition: Other applicable exceptions including qualified §1-2 must be assessed separately.
- Source IDs / provisions: LEG-004 §§7-7third/7-8first/PartII; LEG-005 availability heading.
- Evidence classification: Binding regulation + administrative explanation.
- Remaining limitations: Do not substitute “must use Jobbleder” or “all must digitally bookkeep2027”.
- Historical traceability: RB-01, RB-10; REG-AUD-020.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-021"></a>

#### RB-REQ-021 — Availability after cessation

- Exact supported conclusion: Electronically recorded information must remain electronically available at least six months after business closure under the new §7-7 third paragraph.
- Effective date / temporal boundary: 2027-01-01.
- Transaction/entity scope: Covered closing bookkeeping-obligated business.
- Preconditions: Relevant availability obligation applies.
- Exceptions / transition: Does not replace longer applicable archive-retention periods.
- Source IDs / provisions: LEG-004 §7-7third/PartII; audit RB-10.
- Evidence classification: Binding regulation.
- Remaining limitations: No full cessation/archive architecture or country-storage opinion.
- Historical traceability: RB-10; REG-AUD-020, REG-AUD-023.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-022"></a>

#### RB-REQ-022 — Original electronic-invoice format retention

- Exact supported conclusion: Electronic invoices must be stored in their original format under the amended §13 second paragraph. A PDF view does not replace the structured original. Separate general retention periods remain stated in that paragraph.
- Effective date / temporal boundary: 2027-01-01.
- Transaction/entity scope: Electronic invoices as defined by §3nr.3.
- Preconditions: Identify original electronic document and applicable retention duties.
- Exceptions / transition: No conversion-to-PDF exception inferred from general media-transfer permission.
- Source IDs / provisions: LEG-001 §13second; LEG-002; TECH-004 §14.
- Evidence classification: Binding statute/commencement + technical representation context.
- Remaining limitations: Audit reproduces five-year and3.5-year general periods; not a universal tax/storage/country guide.
- Historical traceability: RB-01, RB-10; REG-AUD-023.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-023"></a>

#### RB-REQ-023 — Transmission, business decision and payment separation

- Exact supported conclusion: Transport acknowledgements describe carriage to a point, business responses describe buyer processing decisions, and payment/settlement is separate. EHF does not guarantee acceptance or faster payment.
- Effective date / temporal boundary: Technical baseline at2026-12-03 observation; no statutory commencement invented.
- Transaction/entity scope: Electronic invoice and credit-note processing.
- Preconditions: Determine the event actually evidenced; Invoice Response is an informative/optional message.
- Exceptions / transition: Business disputes remain possible after technical receipt; “payment initiated” is not confirmed settlement.
- Source IDs / provisions: TECH-005 §§2.1.1/2.1.2/2.2; audit RB-08.
- Evidence classification: Official technical standard.
- Remaining limitations: No actual provider status availability or App behavior verified.
- Historical traceability: RB-08; REG-AUD-018, REG-AUD-024, REG-AUD-027.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-024"></a>

#### RB-REQ-024 — Foreign bookkeeping parties and group transactions

- Exact supported conclusion: The guidance covers foreign branches subject to Norwegian bookkeeping and specified non-established VAT subjects whose filing duty creates bookkeeping obligations; group invoicing has no special exemption even for joint VAT registration.
- Effective date / temporal boundary: Guidance2026-12-01; applicable2027 duty.
- Transaction/entity scope: Norwegian bookkeeping scope, not every foreign company worldwide.
- Preconditions: Assess Norwegian obligations and actual transaction/recipient; separate any dispensation.
- Exceptions / transition: LEG-006 foreign-system relief is case-specific, not an automatic group exception.
- Source IDs / provisions: LEG-007 foreign/group headings; LEG-006 §5.3.
- Evidence classification: Administrative interpretation/practice.
- Remaining limitations: Treaty/entity facts, enforcement and input-VAT consequences not expanded here.
- Historical traceability: RB-09; REG-AUD-026.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-025"></a>

#### RB-REQ-025 — Structured processing and validation do not verify the sale

- Exact supported conclusion: Standards organize invoice data for compatible automated handling; correct original data, checks and recipient business routines remain necessary. Structure alone does not prove commercial correctness or guarantee approval.
- Effective date / temporal boundary: Technical baseline observed2026-12-03.
- Transaction/entity scope: Generic EHF/BIS processing and data validation.
- Preconditions: Appropriate standard and complete/correct underlying information.
- Exceptions / transition: Validation and business decisions are different checks; no actual Jobbleder validation implementation asserted.
- Source IDs / provisions: TECH-004 §§14/15; TECH-005 §§2.1/2.2; audit REG-AUD-017/018.
- Evidence classification: Technical standard + bounded editorial conclusion.
- Remaining limitations: No validation-rule/version integration design or legal compliance certification.
- Historical traceability: RB-04, RB-07; REG-AUD-017, REG-AUD-018.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

<a id="trace-rb-req-026"></a>

#### RB-REQ-026 — Other specific regulatory exceptions

- Exact supported conclusion: The regulation includes separate limited exceptions in §1-1 for stated bankruptcy-estate cases and §§8-13-2/8-14-2 for specified financial/insurance/pension sales documentation. They are not blanket waivers for all transactions of a whole sector.
- Effective date / temporal boundary: Specified2027 provisions; §1-1 receipt sentence2030.
- Transaction/entity scope: Only documentation/entities within each cited provision.
- Preconditions: Read the specific provision and effective sentence; no extension by analogy.
- Exceptions / transition: Exception scope is distinct from low-turnover §1-2 and individual dispensation.
- Source IDs / provisions: LEG-004 §§1-1/8-13-2/8-14-2/PartII; LEG-005 exceptions; LEG-006 §5.2.
- Evidence classification: Binding regulation + administrative summary.
- Remaining limitations: Audit did not develop an exhaustive sector eligibility guide.
- Historical traceability: RB-05, RB-06; REG-AUD-004, REG-AUD-022.
- Verification provenance: accepted baseline v1.0; regulatory observation 2026-12-03. No new retrieval or universal applicability claim.

### Official source ledger inherited from baseline

All15 entries below retain the exact observed URL, original retrieval timestamp, evidence class, relevant passage and limitation from baseline §2. Official titles are preserved in their original language; surrounding handover prose is English. A technical source is not a statute and a historical successful retrieval is not a new accessibility check.

<a id="source-leg-001"></a>

#### LEG-001

- Official title / exact URL: [Lov om endringer i bokføringsloven og enkelte andre lover på finansmarkedsområdet (pliktig digital bokføring og e-fakturering mv.) - Lovdata](https://lovdata.no/dokument/LTI/lov/2026-06-19-39).
- Issuing authority / publisher: Norwegian legislature; Lovdata official publication.
- Evidence classification: Binding statute.
- Publication/update/effectivity record: 19 June 2026; announced 19 June 12:05; Part I effective 2027/2030 via LEG-002/003.
- Actual retrieval: 2026-12-03T17:49:44.181Z (UTC), HTTP200 in 06A.1E; no new retrieval.
- Relevant passages: Part I §3 nr.3, §7 fourth, §10 second/fourth, §11, §13 second; Part VII.
- Verification: retrieved and passage-inspected in accepted audit; consolidated here.
- Known limitations: Original enacted amendment, not a complete consolidated-law certification; commencement via LEG-002/003.

<a id="source-leg-002"></a>

#### LEG-002

- Official title / exact URL: [Delt ikraftsetting av lov 19. juni 2026 nr. 39 om endringer i bokføringsloven og enkelte andre lover på finansmarkedsområdet (pliktig digital bokføring og e-fakturering mv.) - Lovdata](https://lovdata.no/dokument/LTI/forskrift/2026-06-19-1154).
- Issuing authority / publisher: Norwegian commencement authority / Finansdepartementet; Lovdata publication.
- Evidence classification: Binding commencement regulation.
- Publication/update/effectivity record: 19 June 2026; announced 22 June 13:20; 1 July 2026 / 1 January 2027 / 1 January 2030.
- Actual retrieval: 2026-12-03T17:49:44.195Z (UTC), HTTP200 in 06A.1E; no new retrieval.
- Relevant passages: Commencement list for Part I §§3/10/11/13 and §7 fourth; Part II–VI.
- Verification: retrieved and passage-inspected in accepted audit; consolidated here.
- Known limitations: 1 July 2026 changes to other laws are not an EHF issuing deadline.

<a id="source-leg-003"></a>

#### LEG-003

- Official title / exact URL: [Forskrift om overgangsregel til lov 19. juni 2026 nr. 39 om endringer i bokføringsloven og enkelte andre lover på finansmarkedsområdet (pliktig digital bokføring og e-fakturering mv.) - regjeringen.no](https://www.regjeringen.no/no/dokumenter/forskrift-om-overgangsregel-til-lov-19.-juni-2026-nr.-39-om-endringer-i-bokforingsloven-og-enkelte-andre-lover-pa-finansmarkedsomradet-pliktig-digital-bokforing-og-e-fakturering-mv/id3173726/).
- Issuing authority / publisher: Finansdepartementet.
- Evidence classification: Binding transitional regulation.
- Publication/update/effectivity record: 25 September 2026; immediate effect; receipt deadline 1 January 2030.
- Actual retrieval: 2026-12-03T17:49:44.345Z (UTC), HTTP200 in 06A.1E; no new retrieval.
- Relevant passages: §1 receipt deadline; Part II immediate effect.
- Verification: retrieved and passage-inspected in accepted audit; consolidated here.
- Known limitations: Receipt transition must be distinguished from alternative-format transition.

<a id="source-leg-004"></a>

#### LEG-004

- Official title / exact URL: [Forskrift om endring i bokføringsforskriften - Lovdata](https://lovdata.no/dokument/LTI/forskrift/2026-09-29-1933).
- Issuing authority / publisher: Skattedirektoratet (regulation described by LEG-005); Lovdata publication.
- Evidence classification: Binding amending regulation.
- Publication/update/effectivity record: 29 September 2026; announced 14:45; corrected 5 October 2026 (§8-14-2 typo); effective immediately / 2027 / 2028 / 2030.
- Actual retrieval: 2026-12-03T17:49:44.415Z (UTC), HTTP200 in 06A.1E; no new retrieval.
- Relevant passages: Future §§1-1/1-2,5-1-2,5-2-1,5-2-9,7-7/7-8,8-13-2/8-14-2; Part II.
- Verification: retrieved and passage-inspected in accepted audit; consolidated here.
- Known limitations: Mixed effective dates; §1-2 goods wording and calculation/eligibility questions remain open.

<a id="source-leg-005"></a>

#### LEG-005

- Official title / exact URL: [Forskrifter til lovendringer om digital bokføring og e-fakturering - Skatteetaten](https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/forskrifter-til-lovendringer-om-digital-bokforing-og-e-fakturering/).
- Issuing authority / publisher: Skattedirektoratet / Skatteetaten.
- Evidence classification: Administrative interpretation.
- Publication/update/effectivity record: Published/issued 30 September 2026.
- Actual retrieval: 2026-12-03T17:49:44.788Z (UTC), HTTP200 in 06A.1E; no new retrieval.
- Relevant passages: Electronic invoicing; approved formats; transition; exceptions; digital bookkeeping; other changes.
- Verification: retrieved and passage-inspected in accepted audit; consolidated here.
- Known limitations: Practical interpretation and summary, not replacement for full regulation.

<a id="source-leg-006"></a>

#### LEG-006

- Official title / exact URL: [Dispensasjon fra enkelte bestemmelser i bokføringsloven og bokføringsforskriften - Skatteetaten](https://www.skatteetaten.no/rettskilder/type/uttalelser/uttalelser/dispensasjon-fra-enkelte-bestemmelser-i-bokforingsloven-og-bokforingsforskriften/).
- Issuing authority / publisher: Skattedirektoratet / Skatteetaten.
- Evidence classification: Administrative interpretation / dispensation practice.
- Publication/update/effectivity record: Published/issued 2 October 2026; supersedes 27 January 2025 guidance; new section 5.
- Actual retrieval: 2026-12-03T17:49:44.883Z (UTC), HTTP200 in 06A.1E; no new retrieval.
- Relevant passages: §§5.1–5.3.
- Verification: retrieved and passage-inspected in accepted audit; consolidated here.
- Known limitations: Examples are possible grounds, not individual grants; no blanket PDF grace period.

<a id="source-leg-007"></a>

#### LEG-007

- Official title / exact URL: [Krav til å utstede elektronisk faktura fra 1. januar 2027 – spørsmål og svar - Skatteetaten](https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/krav-til-a-utstede-elektronisk-faktura-fra-1.-januar-2027--sporsmal-og-svar/).
- Issuing authority / publisher: Skattedirektoratet / Skatteetaten.
- Evidence classification: Administrative interpretation / Q&A.
- Publication/update/effectivity record: Published/issued 1 December 2026.
- Actual retrieval: 2026-12-03T17:49:45.011Z (UTC), HTTP200 in 06A.1E; no new retrieval.
- Relevant passages: Introduction; group invoicing; foreign businesses; email; PDF supplements; seller/buyer consequences.
- Verification: retrieved and passage-inspected in accepted audit; consolidated here.
- Known limitations: Administrative registry specificity; no expansion into enforcement/VAT-deduction advice.

<a id="source-tech-001"></a>

#### TECH-001

- Official title / exact URL: [Elektronisk handelsformat (EHF) \| Anskaffelser.no](https://www.anskaffelser.no/kategorispesifikk-veiledning/fagsystemer-digitale-anskaffelser/elektronisk-handelsformat-ehf).
- Issuing authority / publisher: DFØ / Anskaffelser.no.
- Evidence classification: Official implementation guidance.
- Publication/update/effectivity record: Updated 13 August 2026.
- Actual retrieval: 2026-12-03T17:49:45.286Z (UTC), HTTP200 in 06A.1E; no new retrieval.
- Relevant passages: Hva er EHF?; network components; exchange.
- Verification: retrieved and passage-inspected in accepted audit; consolidated here.
- Known limitations: General architecture only; no Jobbleder access-point certification.

<a id="source-tech-002"></a>

#### TECH-002

- Official title / exact URL: [Peppol Interoperability Framework - OpenPeppol](https://peppol.org/learn-more/peppol-interoperability-framework/).
- Issuing authority / publisher: OpenPeppol.
- Evidence classification: Official framework / implementation guidance.
- Publication/update/effectivity record: No publication/update date observed.
- Actual retrieval: 2026-12-03T17:49:45.593Z (UTC), HTTP200 in 06A.1E; no new retrieval.
- Relevant passages: Interoperability framework components.
- Verification: retrieved and passage-inspected in accepted audit; consolidated here.
- Known limitations: Undated in accepted observation; not a legal effective date.

<a id="source-tech-003"></a>

#### TECH-003

- Official title / exact URL: [Norway - OpenPeppol](https://peppol.org/learn-more/country-profiles/norway/).
- Issuing authority / publisher: OpenPeppol; Norway profile names DFØ as authority.
- Evidence classification: Official country implementation guidance.
- Publication/update/effectivity record: Updated 16 March 2026.
- Actual retrieval: 2026-12-03T17:49:45.762Z (UTC), HTTP200 in 06A.1E; no new retrieval.
- Relevant passages: National context; Peppol Authority; AP/SMP context.
- Verification: retrieved and passage-inspected in accepted audit; consolidated here.
- Known limitations: Country guidance not transaction-specific eligibility advice.

<a id="source-tech-004"></a>

#### TECH-004

- Official title / exact URL: [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/).
- Issuing authority / publisher: OpenPeppol AISBL, Post-Award Coordinating Community.
- Evidence classification: Official technical standard.
- Publication/update/effectivity record: Version 3.0.22 at retrieval; mutable documentation URL.
- Actual retrieval: 2026-12-03T17:49:46.277Z (UTC), HTTP200 in 06A.1E; no new retrieval.
- Relevant passages: §§5.6,6,7.2.10,14,15; benefits/data processing.
- Verification: retrieved and passage-inspected in accepted audit; consolidated here.
- Known limitations: Observed version 3.0.22; mutable URL; no invented Jobbleder validation implementation.

<a id="source-tech-005"></a>

#### TECH-005

- Official title / exact URL: [BIS Invoice Response 3.2](https://docs.peppol.eu/poacc/upgrade-3/profiles/63-invoiceresponse/).
- Issuing authority / publisher: OpenPeppol, BIS Invoice Response.
- Evidence classification: Official technical standard.
- Publication/update/effectivity record: BIS Invoice Response 3.2 at retrieval; mutable documentation URL.
- Actual retrieval: 2026-12-03T17:49:46.056Z (UTC), HTTP200 in 06A.1E; no new retrieval.
- Relevant passages: §§2.1.1,2.1.2,2.2.
- Verification: retrieved and passage-inspected in accepted audit; consolidated here.
- Known limitations: Observed BIS3.2; response is informative/optional, not payment settlement guarantee.

<a id="source-ref-001"></a>

#### REF-001

- Official title / exact URL: [Regnskapsloven](https://lovdata.no/dokument/NL/lov/1998-07-17-56/KAPITTEL_1).
- Issuing authority / publisher: Norwegian legislature; Lovdata consolidated publication.
- Evidence classification: Binding statutory cross-reference.
- Publication/update/effectivity record: Observed last amendment LOV-2025-06-20-106 effective1January 2026.
- Actual retrieval: 2026-12-03T17:54:21.032Z (UTC), HTTP200 in 06A.1E; no new retrieval.
- Relevant passages: Regnskapsloven §1-2 first items1/2/11 and second/third paragraphs.
- Verification: retrieved and passage-inspected in accepted audit; consolidated here.
- Known limitations: Observed consolidated amendment LOV-2025-06-20-106 effective2026-01-01; no comprehensive tax-category opinion.

<a id="source-ref-002c"></a>

#### REF-002C

- Official title / exact URL: [Skatteforvaltningsforskriften](https://lovdata.no/dokument/SF/forskrift/2016-11-23-1360/KAPITTEL_7-2).
- Issuing authority / publisher: Norwegian tax-regulation authority; Lovdata consolidated publication.
- Evidence classification: Binding regulatory cross-reference.
- Publication/update/effectivity record: §8-2-1 amendment note25June 2025 no.1297.
- Actual retrieval: 2026-12-03T17:55:55.003Z (UTC), HTTP200 in 06A.1E; no new retrieval.
- Relevant passages: Skatteforvaltningsforskriften §8-2-1 second paragraph a–j.
- Verification: retrieved and passage-inspected in accepted audit; consolidated here.
- Known limitations: §8-2-1 amendment note25June 2025 no.1297; do not confuse with failed REF-002/002B provision selection.

<a id="source-ref-003"></a>

#### REF-003

- Official title / exact URL: [DFØ — Krav til digitalisering i offentleg regelverk](https://www.anskaffelser.no/nn/anskaffelsesregelverk/krav-til-digitalisering-i-offentleg-regelverk).
- Issuing authority / publisher: DFØ / Anskaffelser.no.
- Evidence classification: Official public procurement implementation guidance.
- Publication/update/effectivity record: Updated15December 2025.
- Actual retrieval: 2026-12-03T17:54:21.626Z (UTC), HTTP200 in 06A.1E; no new retrieval.
- Relevant passages: Elektronisk faktura og betaling.
- Verification: retrieved and passage-inspected in accepted audit; consolidated here.
- Known limitations: General existing procurement rules; audit did not establish every amount/scope threshold.

### Original findings and context linkage

Original REG-AUD references in §7 preserve the marketing audit provenance. RB-REQ records above retain the historical RB-01–10 trace; the baseline and audit remain linked in §1. RB-OQ records in §12 preserve unresolved constraints. TRH-AC criteria only propose future App review demonstrations; none is marked implemented, tested or legally mandated. The candidate-source rows use actual relevant references, with LEG-007 under004 limited to its original contextual transfer reference, not a source for payment status.

## 16. Repository Integrity and Phase Completion Evidence

### Preflight — actual phase-entry state

| Check | Observed result |
| --- | --- |
| Preparation date | 2026-12-04 — Europe/Berlin |
| Branch | main |
| HEAD | 02d2e2e7459e5e12e540177d36f19a069b4dc601 |
| Git index | Empty staged diff |
| Existing files (tracked + nonignored untracked) | 519 |
| Existing status | 120 entries:3 modified +117 untracked |
| Accepted A02 scope | 15 files:6 runtime +1 report +8 evidence images |
| Unrelated untracked | 103 |
| Preflight difference | None; actual state matches all owner expectations |

The inventory was captured before the first write, using `git ls-files --cached --others --exclude-standard -z` and SHA-256 of actual file bytes, the same scope/exclusions as06A.1F. It is a new actual519-file phase-entry inventory, not a reconstruction of a prior phase. Ignored build/dependency/environment output and Git internals are outside that inventory scope. No reset, restore, checkout, stash or cleanup of original work was used.

### Protected accepted records

| Accepted record | Captured SHA-256; final comparison MATCH |
| --- | --- |
| docs/growth-ehf-regulatory-baseline-v1.0.md | 085a8a8f7a858c5bc833a9f116b5e2cc72edc02f9979e2c92ec3723537198f3d |
| docs/growth-ehf-06a1e-published-content-regulatory-audit.md | 95cc4b80642b6b435f756812acd2a05459292fdd7e3332cfcce6039fac9e56f9 |
| content/blogPosts.ts | 1c866459a60f219575d665661b785b6ca3b18571d4a98dbb06a538d2d9ee5bc9 |
| app/blogg/[slug]/page.tsx | 9fdbb6f1cbb14db1de03511a7079daa5a374c72c2b63c77b6ca1f49e3e870e16 |
| components/blog/blogProductExample.module.css | 13ebfd81d30e6c4be71e91ee11c71b7d888718109154d273e29fb069c3da8f8f |
| content/ehfA02.ts | 569ec575fb34c2e753e52eebf2465386d1b396824d50163dfd5873bf2168bb69 |
| components/blog/ProcessDiagram.tsx | 46f5ba7afbdbe64621801ff54b567eec6c83ffe9c739244b17bd79c46afb4194 |
| components/blog/processDiagram.module.css | b905040ac52310d37674b864704b0ecc8c016316f01c831d2351cd1496056c59 |
| docs/growth-ehf-06b3-a02-ehf-educational-article.md | bd1ca0821e7b64a8e7a9450c9771233beed03c224a0dad65387833cd34910219 |
| docs/growth-ehf-06b3-a02-evidence/A02-V01-1440.png | 3cff6c3eb5c1517997bb5b5d49b0d6b00a5e5f471604448a3991914fb0623a78 |
| docs/growth-ehf-06b3-a02-evidence/A02-V01-375.png | 173793d717178c13f1e8daf35c8384a751df3e75d8589bd01c795e8a19919cd6 |
| docs/growth-ehf-06b3-a02-evidence/A02-V02-1440.png | a5efffeaf66f6c7e913750afd9f96877017dd8abc4819c34ac80f29c6f9ea5b6 |
| docs/growth-ehf-06b3-a02-evidence/A02-V02-375.png | 27ace7fc0478c267795cf2a4618d21abb6afd3a82dcdc856ce6280f582d3909e |
| docs/growth-ehf-06b3-a02-evidence/article-1440.png | 507fca79c54b84c29f60ce96f6d30ee9a1bbeaa2a2293ef7cb5127f004c151d3 |
| docs/growth-ehf-06b3-a02-evidence/article-375.png | 1fb8c029976ae4d0e7548e1a69563d7af10ab8a78c80f48bdfd0fc313a1485a1 |
| docs/growth-ehf-06b3-a02-evidence/comparison-table-320.png | 565f9597d51f3fb837ddcc3d084f3c304a13025a57d03600856c0f733a0c1a98 |
| docs/growth-ehf-06b3-a02-evidence/opengraph.png | 9744a1693636c30548ac9d39ad763073dd8c19b99288c3e5f700adbb49a295a5 |

All519 existing files, all15 A02 files/evidence and all103 unrelated untracked files remain byte-identical. The accepted baseline and audit remain unchanged. No runtime/public content, dependency/configuration, asset, sitemap/robots, environment or existing report modification. The index is unchanged in content and empty; no physical-index byte-hash assertion is made. No separate App repository was accessed. No external source request, product test, automated monitor, new dependency or persistent temporary diagnostic artifact was created. Inline read-only collection/validation used only the marketing repository; the initial capture inside this authorized file is now retained below as inspectable evidence.

### Complete phase-entry Git status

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
?? docs/growth-ehf-regulatory-baseline-v1.0.md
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

### Complete final Git status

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

Final branch `main`; HEAD `02d2e2e7459e5e12e540177d36f19a069b4dc601`; **3 existing modified files +118 untracked files =121 status entries; empty index**. The only new path relative to phase entry is the handover document. All other statuses are unchanged.

### Validation results

| Validation | Actual result |
| --- | --- |
| Markdown structure / mandatory sections | PASS — all16 exact required section titles in order; fences, links, anchors and trailing whitespace checked |
| Candidate completeness / uniqueness | PASS — six original unique IDs/titles; title plus19 fields =20 required items per candidate |
| Candidate status | PASS — every candidate remains CANDIDATE — PENDING APP ROADMAP REVIEW; no approval/implementation promotion |
| Proposed App acceptance criteria | PASS —24 unique proposed criteria, four per candidate; these are not executed or passed App tests |
| Requirement/source traceability | PASS —26 valid normalized requirements; all copied conclusion/date/scope/condition/exception/source/evidence/limitation fields match baseline;15 inherited source entries; forward and reverse candidate/requirement/source/question/criterion views |
| Evidence qualification | PASS — A/B/C inherited evidence distinguished from D/E proposals and F unknowns; no new regulatory interpretation or source retrieval |
| Open questions | PASS — all four regulatory records and separate RB-OQ-005 copied verbatim; unresolved status retained, no definitive eligibility conclusion |
| Cross-references | PASS —71 unique explicit anchors, internal/doc links and referenced requirement/source/question IDs validated; failed historical REF-002/002B remains only a failed-attempt limitation, not an accepted source |
| Review sequence / boundaries | PASS — non-binding dependency review; no new App phase ID, roadmap replacement, provider/schema/API/infrastructure selection or App access |
| Product/marketing status | PASS — educational and actual-product gates separate; A02 accepted/unpublished; A/B not implemented; C/D deferred; R05 HOLD;06A.1H not started |
| Repository integrity | PASS —519/519 original SHA-256 values match, including baseline, audit,15 A02 files/evidence and103 unrelated untracked files |
| Git state / phase manifest | PASS —main/HEAD unchanged;3 existing modified,118 untracked, empty unchanged index; only this document added |
| Git diff checks | PASS —git diff --check; only pre-existing LF-to-CRLF advisories for two existing modified files |
| Runtime tests, lint/TypeScript, production build, browser tests, external retrieval | NOT RUN — OUT OF SCOPE |

Validation date:4December2026, Europe/Berlin. The first source-reference validator flagged the copied failed-attempt identifier REF-002; inspection confirmed it occurs only in the accepted limitation about failed REF-002/002B selection. The validator was scoped to distinguish that history from accepted source references; no regulatory claim or original document was changed. Final validation passes. No temporary diagnostic file needs cleanup.

### Exact phase file manifest

| Path | Action / scope |
| --- | --- |
| docs/growth-ehf-technical-roadmap-handover-v1.0.md | NEW — the only authorized phase file; documentation only |

### Limitations and completion assessment

Regulatory evidence remains the accepted3December2026 observation. No new legal interpretation, source retrieval, provider verification, App inspection or product capability assurance. Four eligibility questions and one separate evidence discrepancy remain unchanged. Suggested D/E safeguards, fields, statuses, criteria and review sequence are pending App-owner decisions, not implementation commitments. The handover is independently readable through its evidence/requirement records and source links, but is not legal certification or a replacement for future case-specific/source/provider review. No unexpected repository discrepancy or phase blocker was found.

**GROWTH.EHF.06A.1G — TECHNICAL ROADMAP HANDOVER COMPLETE — READY FOR OWNER REVIEW**

Recommended subsequent marketing phase: **GROWTH.EHF.06A.1H — Regulatory Content Corrections**, after separate authorization. It is not started. No candidate approved/implemented, roadmap modified, A01 correction applied, A02 published, file staged/committed/pushed or deployment triggered. **RELEASE R05 remains HOLD.**

<details>
<summary>Complete original519-file phase-entry SHA-256 inventory</summary>

| Phase-entry file | Original SHA-256 — final comparison MATCH |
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
| docs/growth-ehf-06a1e-published-content-regulatory-audit.md | 95cc4b80642b6b435f756812acd2a05459292fdd7e3332cfcce6039fac9e56f9 |
| docs/growth-ehf-06b3-a02-ehf-educational-article.md | bd1ca0821e7b64a8e7a9450c9771233beed03c224a0dad65387833cd34910219 |
| docs/growth-ehf-06b3-a02-evidence/A02-V01-1440.png | 3cff6c3eb5c1517997bb5b5d49b0d6b00a5e5f471604448a3991914fb0623a78 |
| docs/growth-ehf-06b3-a02-evidence/A02-V01-375.png | 173793d717178c13f1e8daf35c8384a751df3e75d8589bd01c795e8a19919cd6 |
| docs/growth-ehf-06b3-a02-evidence/A02-V02-1440.png | a5efffeaf66f6c7e913750afd9f96877017dd8abc4819c34ac80f29c6f9ea5b6 |
| docs/growth-ehf-06b3-a02-evidence/A02-V02-375.png | 27ace7fc0478c267795cf2a4618d21abb6afd3a82dcdc856ce6280f582d3909e |
| docs/growth-ehf-06b3-a02-evidence/article-1440.png | 507fca79c54b84c29f60ce96f6d30ee9a1bbeaa2a2293ef7cb5127f004c151d3 |
| docs/growth-ehf-06b3-a02-evidence/article-375.png | 1fb8c029976ae4d0e7548e1a69563d7af10ab8a78c80f48bdfd0fc313a1485a1 |
| docs/growth-ehf-06b3-a02-evidence/comparison-table-320.png | 565f9597d51f3fb837ddcc3d084f3c304a13025a57d03600856c0f733a0c1a98 |
| docs/growth-ehf-06b3-a02-evidence/opengraph.png | 9744a1693636c30548ac9d39ad763073dd8c19b99288c3e5f700adbb49a295a5 |
| docs/growth-ehf-regulatory-baseline-v1.0.md | 085a8a8f7a858c5bc833a9f116b5e2cc72edc02f9979e2c92ec3723537198f3d |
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
