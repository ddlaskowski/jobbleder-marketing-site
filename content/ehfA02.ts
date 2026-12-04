import type { BlogPost } from "./blogPosts"
import { APPLICATION_URL } from "@/components/site/Primitives"

// Proposed R05A publication date: 2026-12-04 (Europe/Oslo); reconcile before staging if publication is later.
export const ehfA02: BlogPost = {
  "id": 20,
  "contentId": "EHF-A02",
  "author": {
    "name": "Jobbleder",
    "type": "Organization"
  },
  "title": "Hva er EHF-faktura? Slik fungerer elektronisk fakturering",
  "slug": "hva-er-ehf-faktura",
  "summary": "Lær hva EHF-faktura er, hvordan elektroniske fakturaer sendes mellom bedrifter, og hva dette betyr for deg som håndverker eller småbedriftseier.",
  "category": "Faktura",
  "tags": [
    "EHF",
    "elektronisk fakturering",
    "håndverker"
  ],
  "createdAt": "2026-12-04",
  "seoTitle": "Hva er EHF-faktura? En enkel forklaring",
  "seoDescription": "Hva er en EHF-faktura, hvordan fungerer den, og hva skiller EHF fra PDF? En enkel guide for håndverkere og små bedrifter.",
  "relatedTopic": "faktura",
  "blocks": [
    {
      "type": "paragraph",
      "text": "En EHF-faktura er en elektronisk faktura med strukturerte data som kan leses og behandles automatisk av mottakerens økonomisystem. EHF står for elektronisk handelsformat og brukes blant annet til fakturering mellom bedrifter og til offentlig sektor."
    },
    {
      "type": "paragraph",
      "text": "I motsetning til en vanlig PDF-faktura trenger ikke mottakeren å hente ut fakturaopplysningene fra et visuelt dokument. Informasjonen er allerede organisert i et standardisert format."
    },
    {
      "type": "paragraph",
      "text": "For håndverkere og små bedrifter betyr dette en ny måte å sende fakturaer på, men selve grunnlaget for faktureringen er fortsatt det samme: utført arbeid, avtalte priser, materialer og tjenester."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Hva betyr EHF?"
    },
    {
      "type": "paragraph",
      "text": "EHF er en forkortelse for elektronisk handelsformat. Det er et standardisert format for elektronisk utveksling av forretningsdokumenter."
    },
    {
      "type": "paragraph",
      "text": "EHF brukes blant annet til fakturaer og kreditnotaer. Standarden gjør det mulig for ulike økonomi- og fakturasystemer å utveksle informasjon på en strukturert måte."
    },
    {
      "type": "paragraph",
      "text": "En EHF-faktura kan inneholde opplysninger som:"
    },
    {
      "type": "list",
      "items": [
        "Selgerens navn og organisasjonsnummer.",
        "Kundens navn og identifikasjonsopplysninger.",
        "Fakturanummer og fakturadato.",
        "Betalingsfrist og betalingsinformasjon.",
        "Beskrivelse av varer og tjenester.",
        "Antall, enhetspriser og beløp.",
        "Merverdiavgift, der det er aktuelt.",
        "Referanser som kunden trenger for å behandle fakturaen."
      ]
    },
    {
      "type": "paragraph",
      "text": "Mange av disse opplysningene kjenner du allerede fra vanlige fakturaer. Forskjellen ligger først og fremst i hvordan informasjonen er organisert og overført."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Hvordan fungerer en EHF-faktura?"
    },
    {
      "type": "paragraph",
      "text": "Når du sender en vanlig PDF-faktura, oppretter du et dokument som kunden kan åpne og lese. Kunden må deretter registrere eller importere opplysningene i sitt eget system."
    },
    {
      "type": "paragraph",
      "text": "Med EHF overføres fakturainformasjonen som strukturerte data."
    },
    {
      "type": "paragraph",
      "text": "En vanlig faktureringsprosess med EHF kan se slik ut:"
    },
    {
      "type": "steps",
      "items": [
        {
          "title": "Du oppretter fakturaen i et system som støtter EHF.",
          "text": ""
        },
        {
          "title": "Systemet kontrollerer fakturaopplysningene og identifiserer mottakeren.",
          "text": ""
        },
        {
          "title": "Fakturaen klargjøres i et standardisert elektronisk format.",
          "text": ""
        },
        {
          "title": "Fakturaen sendes gjennom Peppol-nettverket.",
          "text": ""
        },
        {
          "title": "Mottakerens system mottar fakturadataene og kan behandle dem elektronisk.",
          "text": ""
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "Du trenger normalt ikke å opprette eller redigere den tekniske fakturafilen selv. Dette håndteres av fakturasystemet og tjenestene som brukes til elektronisk fakturering."
    },
    {
      "type": "paragraph",
      "text": "Selv om fakturaen kan behandles automatisk, kan mottakeren fortsatt ha egne rutiner for kontroll, godkjenning og betaling."
    },
    {
      "type": "paragraph",
      "text": "En teknisk bekreftelse på at fakturaen er overført, betyr derfor ikke nødvendigvis at kunden har godkjent eller betalt den."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Hva er Peppol?"
    },
    {
      "type": "paragraph",
      "text": "Peppol er et internasjonalt rammeverk og nettverk for elektronisk utveksling av forretningsdokumenter."
    },
    {
      "type": "paragraph",
      "text": "EHF beskriver hvordan dokumentinformasjonen skal struktureres, mens Peppol legger til rette for at dokumentene kan utveksles mellom ulike systemer."
    },
    {
      "type": "paragraph",
      "text": "Enkelt forklart:"
    },
    {
      "type": "list",
      "items": [
        "EHF beskriver hvordan fakturadataene er organisert.",
        "Peppol gjør det mulig å utveksle dokumentene mellom avsender og mottaker."
      ]
    },
    {
      "type": "paragraph",
      "text": "Bedrifter bruker normalt en faktureringstjeneste eller et økonomisystem som håndterer denne kommunikasjonen."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Hvordan ser en EHF-faktura ut?"
    },
    {
      "type": "paragraph",
      "text": "En EHF-faktura er ikke først og fremst et visuelt dokument."
    },
    {
      "type": "paragraph",
      "text": "Fakturainformasjonen lagres i et strukturert, maskinlesbart format, vanligvis XML. Opplysningene er organisert slik at et kompatibelt system kan identifisere blant annet fakturanummer, beløp, fakturalinjer og betalingsinformasjon."
    },
    {
      "type": "paragraph",
      "text": "Det betyr ikke at du må lese teknisk kode for å kontrollere fakturaen."
    },
    {
      "type": "paragraph",
      "text": "Fakturasystemet kan presentere informasjonen i en oversiktlig visning som ligner på en vanlig faktura. Det er også mulig å lage en PDF-visning av fakturainformasjonen."
    },
    {
      "type": "paragraph",
      "text": "En slik PDF-visning er likevel ikke det samme som den strukturerte elektroniske fakturaen."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Hva er forskjellen på EHF og PDF?"
    },
    {
      "type": "paragraph",
      "text": "Både en PDF-faktura og en EHF-faktura kan inneholde informasjon om det samme salget. Forskjellen ligger i formatet og hvordan mottakerens system kan behandle opplysningene."
    },
    {
      "type": "table",
      "scrollable": true,
      "caption": "Sammenligning av PDF-faktura og EHF-faktura",
      "columns": [
        "Egenskap",
        "PDF-faktura",
        "EHF-faktura"
      ],
      "rows": [
        [
          "Dokumentformat",
          "Visuelt dokument",
          "Strukturerte fakturadata"
        ],
        [
          "Lesing",
          "Kan åpnes i en PDF-leser",
          "Presenteres gjennom et kompatibelt system"
        ],
        [
          "Overføring",
          "For eksempel som e-postvedlegg",
          "Vanligvis gjennom Peppol"
        ],
        [
          "Registrering",
          "Manuelt eller ved hjelp av dokumenttolking",
          "Tilrettelagt for maskinell behandling"
        ],
        [
          "Datainnhenting",
          "Opplysninger må hentes ut fra dokumentet",
          "Opplysninger finnes i standardiserte datafelt"
        ]
      ]
    },
    {
      "type": "processDiagram",
      "id": "A02-V01",
      "label": "Generell illustrasjon: PDF og EHF",
      "flows": [
        {
          "title": "PDF-faktura",
          "steps": [
            "Avsender",
            "PDF-dokument",
            "E-post",
            "Mottaker",
            "Registrering eller dokumenttolking"
          ]
        },
        {
          "title": "EHF-faktura",
          "steps": [
            "Avsender",
            "Strukturerte fakturadata",
            "Peppol",
            "Mottakerens økonomisystem",
            "Elektronisk behandling"
          ]
        }
      ],
      "caption": "Forenklet eksempel på hvordan en PDF-faktura og en EHF-faktura kan overføres og behandles."
    },
    {
      "type": "paragraph",
      "text": "En vanlig PDF-faktura er derfor ikke en EHF-faktura, selv om den sendes elektronisk på e-post."
    },
    {
      "type": "paragraph",
      "text": "PDF kan fortsatt være et egnet fakturaformat i situasjoner der det ikke gjelder krav om strukturert elektronisk fakturering, forutsatt at øvrige fakturakrav er oppfylt."
    },
    {
      "type": "textLink",
      "href": "/blogg/ehf-eller-pdf-faktura",
      "label": "forskjellen mellom EHF og PDF",
      "standalone": true
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Hvem bruker EHF-faktura?"
    },
    {
      "type": "paragraph",
      "text": "EHF brukes av både private virksomheter og offentlige organisasjoner."
    },
    {
      "type": "paragraph",
      "text": "For mange leverandører til offentlig sektor har elektronisk fakturering allerede vært en del av den vanlige faktureringsprosessen i flere år."
    },
    {
      "type": "paragraph",
      "text": "EHF brukes også mellom private bedrifter, for eksempel når en underentreprenør fakturerer en hovedentreprenør for utført arbeid."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Hva betyr de nye fakturakravene fra 2027?"
    },
    {
      "type": "paragraph",
      "text": "De nye kravene til elektronisk fakturering gjør det stadig viktigere for norske bedrifter å forstå forskjellen mellom en vanlig PDF-faktura og en strukturert elektronisk faktura."
    },
    {
      "type": "paragraph",
      "text": "Hvilke krav som gjelder, avhenger blant annet av virksomheten, kunden, salget og de aktuelle overgangsreglene og unntakene."
    },
    {
      "type": "paragraph",
      "text": "EHF er heller ikke det eneste standardiserte formatet for elektronisk fakturering."
    },
    {
      "type": "paragraph",
      "text": "Hvis du driver et enkeltpersonforetak eller aksjeselskap, bør du undersøke hvilke krav som gjelder for din virksomhet og dine kunder."
    },
    {
      "type": "textLink",
      "href": "/blogg/ehf-faktura-enk-og-as",
      "label": "EHF-faktura for ENK og AS",
      "standalone": true
    },
    {
      "type": "linkedParagraph",
      "parts": [
        {
          "text": "Les mer om "
        },
        {
          "text": "de nye kravene til elektronisk fakturering fra 2027",
          "href": "/blogg/nye-krav-til-e-fakturering-2027"
        },
        {
          "text": "."
        }
      ]
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Hva er fordelene med EHF-fakturering?"
    },
    {
      "type": "paragraph",
      "text": "Elektronisk fakturering kan gjøre fakturabehandlingen enklere for både avsender og mottaker."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Mindre manuell registrering"
    },
    {
      "type": "paragraph",
      "text": "Når fakturaopplysningene allerede finnes i et strukturert format, kan mottakerens system bruke informasjonen uten å måtte hente den ut fra en vanlig PDF."
    },
    {
      "type": "paragraph",
      "text": "Dette kan redusere behovet for manuell registrering."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Færre feil ved overføring av opplysninger"
    },
    {
      "type": "paragraph",
      "text": "Manuell registrering kan føre til feil i blant annet fakturanummer, beløp og betalingsinformasjon."
    },
    {
      "type": "paragraph",
      "text": "Strukturerte data kan redusere risikoen for slike registreringsfeil. Det er likevel viktig at opplysningene i den opprinnelige fakturaen er korrekte."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Enklere behandling hos kunden"
    },
    {
      "type": "paragraph",
      "text": "Mottakerens økonomisystem kan bruke fakturadataene som grunnlag for videre behandling, kontroll og godkjenning."
    },
    {
      "type": "paragraph",
      "text": "Hvor mye av prosessen som kan automatiseres, avhenger av systemet og rutinene hos mottakeren."
    },
    {
      "type": "paragraph",
      "text": "EHF er derfor ikke en garanti for raskere betaling, men kan bidra til en mer effektiv faktureringsprosess."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Et praktisk eksempel fra håndverksbransjen"
    },
    {
      "type": "paragraph",
      "text": "Tenk deg at du driver et lite malerfirma og har fått et oppdrag fra en annen bedrift."
    },
    {
      "type": "paragraph",
      "text": "I løpet av oppdraget registrerer du arbeidstimer, materialforbruk og eventuelt ekstraarbeid som er avtalt med kunden."
    },
    {
      "type": "paragraph",
      "text": "Når oppdraget er ferdig, har du et fakturagrunnlag som kan inneholde:"
    },
    {
      "type": "list",
      "items": [
        "32 arbeidstimer.",
        "Avtalt timepris.",
        "Maling og andre materialer.",
        "Eventuelt godkjent ekstraarbeid.",
        "Kundens prosjekt- eller bestillingsreferanse."
      ]
    },
    {
      "type": "paragraph",
      "text": "Du kontrollerer opplysningene og oppretter fakturaen."
    },
    {
      "type": "paragraph",
      "text": "Dersom du bruker et system som støtter EHF, kan fakturainformasjonen deretter klargjøres og sendes elektronisk til kundens system."
    },
    {
      "type": "paragraph",
      "text": "Kunden kan behandle fakturaopplysningene uten å måtte registrere hver fakturalinje fra en vanlig PDF."
    },
    {
      "type": "paragraph",
      "text": "Det viktigste er at fakturagrunnlaget er riktig, uavhengig av hvilket format fakturaen skal sendes i."
    },
    {
      "type": "processDiagram",
      "id": "A02-V02",
      "label": "Generell illustrasjon: fra utført arbeid til ferdig faktura",
      "flows": [
        {
          "title": "Fra utført arbeid til ferdig faktura",
          "steps": [
            "Kunde og prosjekt",
            "Utført arbeid",
            "Timer og materialer",
            "Fakturagrunnlag",
            "Faktura",
            "Elektronisk fakturering"
          ],
          "emphasizeLast": true
        }
      ],
      "caption": "Eksempel på en generell arbeidsflyt fra utført arbeid til elektronisk fakturering. EHF-fakturering er under utvikling i Jobbleder."
    },
    {
      "type": "paragraph",
      "text": "For håndverkere begynner god fakturering derfor lenge før fakturaen sendes. Den begynner med oversikt over kunder, prosjekter, arbeidstimer og avtalte priser."
    },
    {
      "type": "linkedParagraph",
      "parts": [
        {
          "text": "Les mer om hvordan du går "
        },
        {
          "text": "fra timeliste til faktura",
          "href": "/blogg/timeliste-og-faktura"
        },
        {
          "text": "."
        }
      ]
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Jobbleder forbereder EHF-fakturering"
    },
    {
      "type": "paragraph",
      "text": "Jobbleder er et digitalt arbeidsverktøy for håndverkere og små håndverksbedrifter."
    },
    {
      "type": "paragraph",
      "text": "I dagens Jobbleder kan du samle kunder, prosjekter, arbeidsregistreringer, timelister, tilbud, kontrakter og fakturaer på ett sted."
    },
    {
      "type": "paragraph",
      "text": "Du kan blant annet registrere utført arbeid, opprette timelister og bruke registrerte opplysninger som grunnlag for fakturering."
    },
    {
      "type": "paragraph",
      "text": "I dag kan du opprette et ubegrenset antall fakturaer gratis og laste dem ned som PDF med Jobbleder-vannmerke. Du sender selv fakturaen til kunden."
    },
    {
      "type": "paragraph",
      "text": "Vi jobber med å gjøre EHF-fakturering til en naturlig del av Jobbleder – fra utført arbeid til ferdig faktura."
    },
    {
      "type": "paragraph",
      "text": "EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder."
    },
    {
      "type": "linkedParagraph",
      "parts": [
        {
          "text": "Les mer om "
        },
        {
          "text": "EHF-fakturering i Jobbleder",
          "href": "/ehf-faktura"
        },
        {
          "text": "."
        }
      ]
    },
    {
      "type": "linkedParagraph",
      "parts": [
        {
          "text": "Du kan allerede nå prøve "
        },
        {
          "text": "dagens fakturaprogram gratis",
          "href": "/fakturaprogram-gratis"
        },
        {
          "text": "."
        }
      ]
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Vanlige spørsmål om EHF-faktura"
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Hva står EHF for?"
    },
    {
      "type": "paragraph",
      "text": "EHF står for elektronisk handelsformat. Det er et standardisert format for elektronisk utveksling av forretningsdokumenter, blant annet fakturaer og kreditnotaer."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Er EHF det samme som elektronisk faktura?"
    },
    {
      "type": "paragraph",
      "text": "EHF er et format for strukturerte elektroniske fakturaer og andre forretningsdokumenter. Det finnes også andre standardiserte formater for elektronisk fakturering."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Er en PDF-faktura en EHF-faktura?"
    },
    {
      "type": "paragraph",
      "text": "Nei. En vanlig PDF-faktura er et visuelt dokument, mens en EHF-faktura inneholder strukturerte data som kan behandles av kompatible systemer."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Kan jeg sende en EHF-faktura på e-post?"
    },
    {
      "type": "paragraph",
      "text": "En XML-fil kan teknisk sett sendes som et e-postvedlegg. Dette er imidlertid ikke det samme som å sende en strukturert elektronisk faktura mellom systemer på en måte som oppfyller kravene til elektronisk fakturering."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Må alle bedrifter bruke EHF?"
    },
    {
      "type": "paragraph",
      "text": "Ikke nødvendigvis. Hvilke krav som gjelder, avhenger av virksomheten, kunden og salget, samt aktuelle overgangsregler og unntak. EHF er heller ikke det eneste standardiserte formatet for elektronisk fakturering."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Kan en EHF-faktura inneholde vedlegg?"
    },
    {
      "type": "paragraph",
      "text": "Elektroniske fakturaer kan ha tilleggsdokumentasjon, for eksempel en timeliste eller annen dokumentasjon av utført arbeid, dersom formatet og systemene støtter det."
    },
    {
      "type": "paragraph",
      "text": "Obligatoriske fakturaopplysninger må likevel fremgå av selve den elektroniske fakturaen."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Betyr EHF at fakturaen blir betalt automatisk?"
    },
    {
      "type": "paragraph",
      "text": "Nei. EHF handler om elektronisk utveksling av fakturainformasjon. Betaling, kontroll og godkjenning følger mottakerens egne rutiner."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Kan jeg sende EHF-faktura med Jobbleder?"
    },
    {
      "type": "paragraph",
      "text": "Ikke ennå. Jobbleder støtter i dag opprettelse og nedlasting av fakturaer som PDF. EHF-fakturering er under utvikling."
    },
    {
      "type": "heading",
      "text": "Kilder og videre lesning",
      "level": 2
    },
    {
      "type": "textLink",
      "label": "DFØ – Elektronisk handelsformat (EHF)",
      "href": "https://www.anskaffelser.no/kategorispesifikk-veiledning/fagsystemer-digitale-anskaffelser/elektronisk-handelsformat-ehf",
      "standalone": true
    },
    {
      "type": "textLink",
      "label": "OpenPeppol – Peppol Interoperability Framework",
      "href": "https://peppol.org/learn-more/peppol-interoperability-framework/",
      "standalone": true
    },
    {
      "type": "textLink",
      "label": "OpenPeppol – Norway",
      "href": "https://peppol.org/learn-more/country-profiles/norway/",
      "standalone": true
    },
    {
      "type": "textLink",
      "label": "OpenPeppol – Peppol BIS Billing",
      "href": "https://docs.peppol.eu/poacc/billing/3.0/bis/",
      "standalone": true
    },
    {
      "type": "textLink",
      "label": "OpenPeppol – BIS Invoice Response",
      "href": "https://docs.peppol.eu/poacc/upgrade-3/profiles/63-invoiceresponse/",
      "standalone": true
    },
    {
      "type": "textLink",
      "label": "Skatteetaten – Krav til å utstede elektronisk faktura fra 1. januar 2027 – spørsmål og svar",
      "href": "https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/krav-til-a-utstede-elektronisk-faktura-fra-1.-januar-2027--sporsmal-og-svar/",
      "standalone": true
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Fra utført arbeid til ferdig faktura"
    },
    {
      "type": "paragraph",
      "text": "Samle kunder, prosjekter, timelister og fakturaer på ett sted med Jobbleder."
    },
    {
      "type": "link",
      "href": APPLICATION_URL,
      "label": "Prøv Jobbleder gratis"
    }
  ]
}
