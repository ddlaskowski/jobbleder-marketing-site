import type { BlogPost } from "./blogPosts"
import { APPLICATION_URL } from "@/components/site/Primitives"

// Proposed R05A publication date: 2026-12-04 (Europe/Oslo); reconcile before staging if publication is later.
export const ehfA04: BlogPost = {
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
  "relatedTopic": "faktura",
  "blocks": [
    {
      "type": "paragraph",
      "text": "En PDF-faktura og en EHF-faktura kan inneholde de samme opplysningene om et utført arbeid, men de er laget for ulike måter å behandle fakturadata på."
    },
    {
      "type": "paragraph",
      "text": "En PDF-faktura er et dokument som mennesker kan åpne og lese. En EHF-faktura inneholder strukturerte data som kan behandles direkte av et faktura- eller økonomisystem."
    },
    {
      "type": "linkedParagraph",
      "parts": [
        {
          "text": "Med "
        },
        {
          "text": "de nye kravene til elektronisk fakturering fra 1. januar 2027",
          "href": "/blogg/nye-krav-til-e-fakturering-2027"
        },
        {
          "text": " blir forskjellen mellom disse formatene viktigere for norske bedrifter."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "Betyr det at du må slutte å bruke PDF? Ikke nødvendigvis. Hvilket format du kan bruke, avhenger blant annet av hvem du fakturerer, hvilke krav som gjelder for virksomheten din, og aktuelle overgangsregler og unntak."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Kort fortalt"
    },
    {
      "type": "list",
      "items": [
        "PDF er et dokumentformat som er godt egnet til visning og lesing.",
        "EHF er et standardisert format for strukturerte elektroniske fakturadata.",
        "Fakturasystemer kan også lese og tolke PDF-fakturaer automatisk.",
        "En vanlig PDF-faktura oppfyller ikke i seg selv kravene til strukturert elektronisk fakturering.",
        "PDF kan fortsatt brukes der det ikke gjelder krav om strukturert elektronisk faktura.",
        "Timelister, arbeidsrapporter og annen dokumentasjon kan fortsatt være relevante ved elektronisk fakturering.",
        "Elektronisk levering av en faktura betyr ikke nødvendigvis at den er godkjent eller betalt."
      ]
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Hva er en PDF-faktura?"
    },
    {
      "type": "paragraph",
      "text": "En PDF-faktura er et fakturadokument som kan åpnes på en datamaskin, mobiltelefon eller et nettbrett."
    },
    {
      "type": "paragraph",
      "text": "Dokumentet viser vanligvis opplysninger som fakturanummer, fakturadato, kunde, beskrivelse av varer eller tjenester, beløp, eventuell merverdiavgift og betalingsinformasjon."
    },
    {
      "type": "paragraph",
      "text": "PDF-formatet gjør det enkelt å presentere fakturaen med et fast visuelt oppsett. Bedriften kan blant annet bruke egen logo, tydelige tabeller og en oversiktlig beskrivelse av arbeidet."
    },
    {
      "type": "paragraph",
      "text": "En PDF-faktura kan for eksempel sendes til kunden på e-post når dette er en egnet og tillatt måte å fakturere på."
    },
    {
      "type": "paragraph",
      "text": "Selv om dokumentet sendes digitalt, betyr det ikke at fakturadataene er strukturert på den måten som kreves ved strukturert elektronisk fakturering."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Hva er en EHF-faktura?"
    },
    {
      "type": "paragraph",
      "text": "EHF står for Elektronisk handelsformat."
    },
    {
      "type": "paragraph",
      "text": "En EHF-faktura inneholder fakturaopplysninger i en standardisert, maskinlesbar struktur. Fakturanummer, beløp, betalingsinformasjon og fakturalinjer har definerte plasseringer og betydninger i datastrukturen."
    },
    {
      "type": "paragraph",
      "text": "Fakturaen kan overføres elektronisk gjennom Peppol-nettverket og behandles av mottakerens økonomisystem."
    },
    {
      "type": "paragraph",
      "text": "Mottakeren trenger dermed ikke å hente ut de samme opplysningene fra et visuelt fakturadokument før de kan behandles."
    },
    {
      "type": "paragraph",
      "text": "En EHF-faktura kan også presenteres i et lesbart format ved hjelp av et egnet system. Det betyr at mennesker fortsatt kan kontrollere fakturaen og se hva kunden blir fakturert for."
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "/blogg/hva-er-ehf-faktura",
      "label": "hva en EHF-faktura er"
    },
    {
      "type": "heading",
      "level": 2,
      "text": "EHF eller PDF – sammenligning"
    },
    {
      "type": "table",
      "caption": "EHF eller PDF – sammenligning",
      "columns": [
        "Egenskap",
        "PDF-faktura",
        "EHF-faktura"
      ],
      "rows": [
        [
          "Format",
          "Visuelt dokument",
          "Strukturerte fakturadata"
        ],
        [
          "Lesbarhet",
          "Kan åpnes direkte i en PDF-leser",
          "Kan vises i et egnet system"
        ],
        [
          "Databehandling",
          "Manuell registrering eller automatisk dokumenttolking",
          "Behandling av strukturerte data"
        ],
        [
          "Overføring",
          "For eksempel via e-post",
          "Via elektronisk fakturainfrastruktur"
        ],
        [
          "Automatisering",
          "Avhenger av dokumenttolking og system",
          "Avhenger av system og integrasjon"
        ],
        [
          "Visuelt oppsett",
          "Fast dokumentoppsett",
          "Avhenger av systemets visning"
        ],
        [
          "Støttedokumentasjon",
          "Kan følge fakturaen",
          "Kan følge fakturaen innenfor gjeldende krav"
        ],
        [
          "Bruksområde",
          "Der PDF-fakturering kan benyttes",
          "Strukturert elektronisk fakturering"
        ]
      ],
      "scrollable": true
    },
    {
      "type": "paragraph",
      "text": "Den viktigste forskjellen ligger ikke nødvendigvis i hvordan fakturaen ser ut, men i hvordan fakturaopplysningene er organisert og kan behandles."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Kan fakturasystemer lese PDF automatisk?"
    },
    {
      "type": "paragraph",
      "text": "Ja. Mange moderne økonomisystemer kan hente ut informasjon fra PDF-fakturaer ved hjelp av tekstuttrekk, dokumenttolking og OCR."
    },
    {
      "type": "paragraph",
      "text": "OCR står for Optical Character Recognition og brukes blant annet til å gjenkjenne tekst i skannede dokumenter og bilder."
    },
    {
      "type": "paragraph",
      "text": "Et system kan for eksempel forsøke å identifisere fakturanummer, forfallsdato, kontonummer og fakturabeløp automatisk."
    },
    {
      "type": "paragraph",
      "text": "Resultatet kan imidlertid påvirkes av dokumentets kvalitet, oppsett og hvordan opplysningene er presentert."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Fra PDF til fakturadata"
    },
    {
      "type": "processDiagram",
      "id": "A04-V02A",
      "label": "Fra PDF til fakturadata",
      "flows": [
        {
          "title": "PDF-faktura",
          "steps": [
            "PDF-faktura",
            "Dokumenttolking eller OCR",
            "Identifisering av fakturadata",
            "Kontroll og behandling"
          ]
        }
      ],
      "caption": "Forenklet eksempel på hvordan fakturadata kan hentes ut fra en PDF-faktura."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Fra EHF til fakturadata"
    },
    {
      "type": "processDiagram",
      "id": "A04-V02B",
      "label": "Fra EHF til fakturadata",
      "flows": [
        {
          "title": "EHF-faktura",
          "steps": [
            "EHF-faktura",
            "Strukturerte fakturadata",
            "Validering",
            "Kontroll og behandling"
          ]
        }
      ],
      "caption": "Forenklet eksempel på behandling av strukturerte fakturadata."
    },
    {
      "type": "paragraph",
      "text": "Ved EHF er opplysningene allerede organisert i en definert struktur. Systemet trenger derfor ikke å tolke et visuelt dokument for å identifisere de samme feltene."
    },
    {
      "type": "paragraph",
      "text": "Det betyr ikke at en EHF-faktura alltid er korrekt. Feil kundeopplysninger, priser, fakturalinjer eller referanser kan fortsatt føre til problemer."
    },
    {
      "type": "paragraph",
      "text": "Begge formatene krever gode fakturagrunnlag og nødvendige kontroller."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Kan du fortsatt sende PDF-faktura i 2027?"
    },
    {
      "type": "paragraph",
      "text": "Ja, i situasjoner der det ikke gjelder krav om strukturert elektronisk faktura."
    },
    {
      "type": "paragraph",
      "text": "Fra 1. januar 2027 innføres nye krav til elektronisk fakturering mellom bokføringspliktige virksomheter."
    },
    {
      "type": "paragraph",
      "text": "Frem til 1. januar 2030 gjelder sendeplikten i praksis når den bokføringspliktige mottakeren er registrert for mottak i ELMA eller et annet SMP-register som er godkjent av Peppol-nettverket. Overgangsregler og unntak kan ha betydning for hvilke krav som gjelder."
    },
    {
      "type": "paragraph",
      "text": "Fakturering til privatpersoner omfattes ikke av den nye sendeplikten mellom bokføringspliktige virksomheter."
    },
    {
      "type": "paragraph",
      "text": "Det betyr at PDF fortsatt kan være et aktuelt format, for eksempel når en håndverker fakturerer en privatkunde, forutsatt at øvrige fakturakrav er oppfylt."
    },
    {
      "type": "paragraph",
      "text": "Du bør derfor ikke velge fakturaformat utelukkende ut fra hva som er enklest for deg eller kunden. Undersøk hvilke regler som gjelder for den aktuelle transaksjonen."
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "/blogg/ehf-faktura-enk-og-as",
      "label": "hvilke krav som gjelder for ENK og AS"
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Kan en EHF-faktura ha PDF-vedlegg?"
    },
    {
      "type": "paragraph",
      "text": "Ja. En elektronisk faktura kan ha relevant støttedokumentasjon, forutsatt at gjeldende formatkrav og øvrige regler er oppfylt."
    },
    {
      "type": "paragraph",
      "text": "For håndverkere kan slik dokumentasjon blant annet være:"
    },
    {
      "type": "list",
      "items": [
        "Timelister.",
        "Arbeidsrapporter.",
        "Bilder fra prosjektet.",
        "Dokumentasjon av tilleggsarbeid.",
        "Oversikter over materialforbruk."
      ]
    },
    {
      "type": "paragraph",
      "text": "Det er viktig å skille mellom fakturadata og dokumentasjon som støtter fakturaen."
    },
    {
      "type": "paragraph",
      "text": "Hvis bestemte opplysninger skal inngå i den strukturerte fakturaen, er det ikke tilstrekkelig å plassere dem bare i et PDF-vedlegg."
    },
    {
      "type": "paragraph",
      "text": "En timeliste kan dokumentere hvordan arbeidstimene er registrert, mens fakturaen inneholder de nødvendige opplysningene om arbeidet som faktureres."
    },
    {
      "type": "paragraph",
      "text": "En lesbar PDF-versjon av en elektronisk faktura kan også være nyttig for mennesker. Den erstatter imidlertid ikke de strukturerte fakturadataene eller kravene til oppbevaring av fakturaen i originalformat når slike krav gjelder."
    },
    {
      "type": "paragraph",
      "text": "Overgangen til EHF betyr derfor ikke at PDF-dokumenter mister sin verdi."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "EHF eller PDF i håndverksbransjen"
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Eksempel 1 – Oppussing for en privatkunde"
    },
    {
      "type": "paragraph",
      "text": "En maler utfører oppussing av en privat bolig og skal fakturere kunden for arbeid og materialer."
    },
    {
      "type": "paragraph",
      "text": "En PDF-faktura kan fortsatt være et egnet alternativ når øvrige fakturakrav er oppfylt."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Eksempel 2 – Underentreprise for en annen bedrift"
    },
    {
      "type": "paragraph",
      "text": "En gulvlegger utfører arbeid som underentreprenør for et byggefirma."
    },
    {
      "type": "paragraph",
      "text": "Når virksomhetene er omfattet av sendeplikten, mottakeren er registrert for elektronisk fakturamottak og ingen relevante unntak gjelder, må fakturaen oppfylle kravene til strukturert elektronisk fakturering."
    },
    {
      "type": "paragraph",
      "text": "En vanlig PDF sendt på e-post er da ikke tilstrekkelig."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Eksempel 3 – Fakturering med timeliste"
    },
    {
      "type": "paragraph",
      "text": "En tømrer fakturerer arbeid basert på registrerte timer."
    },
    {
      "type": "paragraph",
      "text": "Fakturaen inneholder opplysningene som er nødvendige for faktureringen, mens timelisten dokumenterer når og hvor mye arbeid som er utført."
    },
    {
      "type": "paragraph",
      "text": "Timelisten kan fortsatt være et nyttig PDF-dokument, også når selve fakturaen sendes elektronisk i et strukturert format."
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "/blogg/timeliste-og-faktura",
      "label": "fra timeliste til faktura"
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Eksempel 4 – Oppdrag for en kommune"
    },
    {
      "type": "paragraph",
      "text": "En håndverksbedrift utfører vedlikeholdsarbeid for en kommune."
    },
    {
      "type": "paragraph",
      "text": "Bedriften må undersøke gjeldende krav til elektronisk fakturering ved offentlige anskaffelser og sørge for at nødvendige bestillingsreferanser og andre påkrevde opplysninger følger fakturaen."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Levert faktura er ikke det samme som betalt faktura"
    },
    {
      "type": "paragraph",
      "text": "Elektronisk fakturering kan gjøre det enklere å overføre og behandle fakturadata. Det er likevel viktig å skille mellom tre forskjellige hendelser."
    },
    {
      "type": "note",
      "text": "Levering: Fakturaen er overført til mottakeren."
    },
    {
      "type": "note",
      "text": "Godkjenning: Mottakeren har kontrollert og akseptert fakturaen."
    },
    {
      "type": "note",
      "text": "Betaling: Kunden har gjort opp det fakturerte beløpet."
    },
    {
      "type": "paragraph",
      "text": "En teknisk bekreftelse på levering betyr ikke nødvendigvis at mottakeren har godkjent fakturaen."
    },
    {
      "type": "paragraph",
      "text": "Kunden kan for eksempel oppdage feil i fakturagrunnlaget, mangle en bestillingsreferanse eller være uenig i beløpet."
    },
    {
      "type": "paragraph",
      "text": "Hvilke statusopplysninger avsenderen får tilgang til, avhenger av systemene og tjenestene som brukes."
    },
    {
      "type": "paragraph",
      "text": "EHF er derfor ikke en garanti for at fakturaen blir godkjent eller betalt raskere."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "God fakturering begynner før du velger format"
    },
    {
      "type": "paragraph",
      "text": "Uansett om du bruker PDF eller EHF, trenger du et godt fakturagrunnlag."
    },
    {
      "type": "paragraph",
      "text": "For en håndverksbedrift kan dette innebære å ha oversikt over:"
    },
    {
      "type": "list",
      "items": [
        "Hvem kunden er.",
        "Hvilket prosjekt arbeidet gjelder.",
        "Hvilket arbeid som er utført.",
        "Hvor mange timer som er registrert.",
        "Hvilke materialer som skal faktureres.",
        "Hvilke priser og betingelser som er avtalt.",
        "Hvilken dokumentasjon kunden trenger."
      ]
    },
    {
      "type": "paragraph",
      "text": "Et godt fakturagrunnlag gjør det enklere å opprette en korrekt faktura, uavhengig av hvordan den skal sendes."
    },
    {
      "type": "paragraph",
      "text": "Det er derfor fornuftig å organisere arbeidet og dokumentasjonen allerede før du begynner å forberede bedriften på nye fakturakrav."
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
      "text": "I dagens Jobbleder kan du samle kunder og prosjekter, registrere utført arbeid, opprette timelister, lage tilbud og kontrakter og opprette fakturaer."
    },
    {
      "type": "paragraph",
      "text": "Du kan opprette et ubegrenset antall fakturaer gratis og laste dem ned som PDF med Jobbleder-vannmerke. Du sender selv fakturaene til kundene."
    },
    {
      "type": "paragraph",
      "text": "Vi jobber med å gjøre EHF-fakturering til en naturlig del av Jobbleder – fra utført arbeid til ferdig faktura."
    },
    {
      "type": "paragraph",
      "text": "Målet er å knytte elektronisk fakturering til arbeidsflyten som håndverkere allerede bruker for å organisere arbeid og fakturagrunnlag."
    },
    {
      "type": "note",
      "text": "EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder."
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "/fakturaprogram-gratis",
      "label": "dagens fakturaprogram"
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Vanlige spørsmål om EHF og PDF"
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Er en PDF-faktura en elektronisk faktura?"
    },
    {
      "type": "paragraph",
      "text": "En PDF-faktura kan sendes elektronisk, men en vanlig PDF oppfyller ikke i seg selv kravene til strukturert elektronisk fakturering."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Blir PDF-faktura ulovlig i 2027?"
    },
    {
      "type": "paragraph",
      "text": "Nei. PDF kan fortsatt brukes der det ikke gjelder krav om strukturert elektronisk faktura, forutsatt at øvrige fakturakrav er oppfylt."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Kan jeg sende en PDF-faktura til en privatkunde?"
    },
    {
      "type": "paragraph",
      "text": "Ja. Den nye sendeplikten mellom bokføringspliktige virksomheter gjelder ikke fakturering til privatpersoner. Øvrige fakturakrav må fortsatt være oppfylt."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Er EHF det eneste tillatte elektroniske fakturaformatet?"
    },
    {
      "type": "paragraph",
      "text": "Nei. EHF er et standardisert format for elektronisk fakturering."
    },
    {
      "type": "paragraph",
      "text": "I perioden 1. januar 2027 til 31. desember 2029 kan partene avtale å bruke andre elektroniske fakturaformater enn de godkjente standardene. Formatet må oppfylle kravene i bokføringsloven til strukturert elektronisk faktura som er egnet for automatisert behandling."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Kan jeg legge ved en timeliste som PDF når jeg sender EHF?"
    },
    {
      "type": "paragraph",
      "text": "Ja, når vedlegget oppfyller gjeldende formatkrav og øvrige regler. Opplysninger som skal inngå i den strukturerte fakturaen, må fortsatt finnes i selve fakturaen."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Kan jeg oppbevare bare PDF-versjonen av en EHF-faktura?"
    },
    {
      "type": "paragraph",
      "text": "En PDF-visning erstatter ikke krav om oppbevaring av en strukturert elektronisk faktura i originalformat når slike krav gjelder."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Er en EHF-faktura alltid korrekt?"
    },
    {
      "type": "paragraph",
      "text": "Nei. En strukturert faktura kan fortsatt inneholde feil i blant annet kundeopplysninger, priser, beløp og referanser."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Kan jeg sende EHF-faktura fra Jobbleder?"
    },
    {
      "type": "paragraph",
      "text": "Ikke ennå. EHF-fakturering er under utvikling. I dagens Jobbleder kan du opprette fakturaer, laste dem ned som PDF og selv sende dem til kundene."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Kilder og videre lesning"
    },
    {
      "type": "textLink",
      "standalone": true,
      "label": "Skatteetaten – Krav til å utstede elektronisk faktura fra 1. januar 2027 – spørsmål og svar.",
      "href": "https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/krav-til-a-utstede-elektronisk-faktura-fra-1.-januar-2027--sporsmal-og-svar/"
    },
    {
      "type": "textLink",
      "standalone": true,
      "label": "Skatteetaten – Forskrifter til lovendringer om digital bokføring og e-fakturering.",
      "href": "https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/forskrifter-til-lovendringer-om-digital-bokforing-og-e-fakturering/"
    },
    {
      "type": "textLink",
      "standalone": true,
      "label": "Lovdata – Lov om endringer i bokføringsloven og enkelte andre lover på finansmarkedsområdet.",
      "href": "https://lovdata.no/dokument/LTI/lov/2026-06-19-39"
    },
    {
      "type": "textLink",
      "standalone": true,
      "label": "DFØ – Elektronisk handelsformat (EHF).",
      "href": "https://www.anskaffelser.no/kategorispesifikk-veiledning/fagsystemer-digitale-anskaffelser/elektronisk-handelsformat-ehf"
    },
    {
      "type": "textLink",
      "standalone": true,
      "label": "OpenPeppol – Peppol BIS Billing 3.0.",
      "href": "https://docs.peppol.eu/poacc/billing/3.0/bis/"
    },
    {
      "type": "textLink",
      "standalone": true,
      "label": "OpenPeppol – Peppol BIS Invoice Response.",
      "href": "https://docs.peppol.eu/poacc/upgrade-3/profiles/63-invoiceresponse/"
    },
    {
      "type": "paragraph",
      "text": "Denne artikkelen gir generell informasjon om elektronisk fakturering og erstatter ikke individuell juridisk eller regnskapsfaglig rådgivning. Undersøk alltid hvilke regler som gjelder for virksomheten din."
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
    }
  ]
}
