import type { BlogPost } from "./blogPosts"
import { APPLICATION_URL } from "@/components/site/Primitives"

// Proposed R05A publication date: 2026-12-04 (Europe/Oslo); reconcile before staging if publication is later.
export const ehfA03: BlogPost = {
  "id": 21,
  "contentId": "EHF-A03",
  "author": {
    "name": "Jobbleder",
    "type": "Organization"
  },
  "title": "EHF-faktura for ENK og AS – hva gjelder for din bedrift?",
  "slug": "ehf-faktura-enk-og-as",
  "summary": "Må du sende EHF-faktura når du driver ENK eller AS? Lær hvordan virksomhetstype, kunder og de nye fakturakravene påvirker små bedrifter og håndverkere.",
  "category": "Faktura",
  "tags": [
    "EHF",
    "ENK",
    "AS",
    "håndverker"
  ],
  "createdAt": "2026-12-04",
  "seoTitle": "EHF-faktura for ENK og AS",
  "seoDescription": "Driver du enkeltpersonforetak eller aksjeselskap? Les hva elektronisk fakturering betyr for små bedrifter, og hvordan du kan forberede deg.",
  "relatedTopic": "faktura",
  "blocks": [
    {
      "type": "paragraph",
      "text": "Driver du et enkeltpersonforetak (ENK) eller et aksjeselskap (AS)? Fra 1. januar 2027 innføres nye krav til elektronisk fakturering mellom bokføringspliktige virksomheter."
    },
    {
      "type": "paragraph",
      "text": "For mange håndverkere og små bedrifter betyr dette at faktureringen gradvis må tilpasses nye digitale krav. Men betyr det at alle enkeltpersonforetak og aksjeselskaper må sende EHF-faktura? Og hva skjer dersom du hovedsakelig jobber for privatpersoner?"
    },
    {
      "type": "paragraph",
      "text": "Svaret avhenger ikke bare av hvordan bedriften din er organisert, men også av hvem du fakturerer, hvilke krav som gjelder for virksomheten, og om kunden kan motta elektroniske fakturaer."
    },
    {
      "type": "paragraph",
      "text": "I denne guiden ser vi nærmere på hva elektronisk fakturering betyr for ENK, AS og små håndverksbedrifter."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Kort fortalt"
    },
    {
      "type": "list",
      "items": [
        "Fra 1. januar 2027 innføres nye krav til elektronisk fakturering mellom bokføringspliktige virksomheter.",
        "Et enkeltpersonforetak er ikke automatisk unntatt fra kravene.",
        "Et aksjeselskap må også ta hensyn til hvem det fakturerer.",
        "De nye B2B-kravene gjelder ikke i seg selv fakturering til privatpersoner.",
        "Frem til 2030 har mottakerens registrering for elektronisk fakturamottak betydning for sendeplikten i praksis.",
        "Det finnes overgangsregler og unntak.",
        "EHF er et standardisert elektronisk fakturaformat. En vanlig PDF-faktura er ikke en strukturert elektronisk faktura."
      ]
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
      "text": "Må enkeltpersonforetak sende EHF-faktura?"
    },
    {
      "type": "paragraph",
      "text": "Ja, et enkeltpersonforetak kan være omfattet av de nye kravene til elektronisk fakturering."
    },
    {
      "type": "paragraph",
      "text": "Det avgjørende er ikke bare at virksomheten er registrert som ENK. Du må også undersøke hvilke bokføringskrav som gjelder for virksomheten din, hvem kunden er, og om det finnes relevante overgangsregler eller unntak."
    },
    {
      "type": "paragraph",
      "text": "En håndverker som driver enkeltpersonforetak, kan for eksempel ha både privatkunder og bedriftskunder. Kravene til fakturaformat kan derfor variere mellom ulike oppdrag."
    },
    {
      "type": "paragraph",
      "text": "Dersom du arbeider som underentreprenør for andre bokføringspliktige virksomheter, er det særlig viktig å forberede seg på elektronisk fakturering."
    },
    {
      "type": "paragraph",
      "text": "Selv om du driver alene, kan de samme kravene til elektronisk fakturering være relevante for deg som for en større bedrift."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Må aksjeselskaper sende EHF-faktura?"
    },
    {
      "type": "paragraph",
      "text": "Aksjeselskaper er regnskapspliktige etter regnskapsloven og omfattes som utgangspunkt av de nye kravene ved fakturering mellom bokføringspliktige virksomheter."
    },
    {
      "type": "paragraph",
      "text": "Det betyr likevel ikke at alle fakturaer fra et aksjeselskap automatisk må sendes som EHF."
    },
    {
      "type": "paragraph",
      "text": "En liten malerbedrift organisert som AS kan for eksempel fakturere både privatpersoner, andre bedrifter og offentlige virksomheter. Hvilke krav som gjelder, må vurderes ut fra den aktuelle transaksjonen."
    },
    {
      "type": "paragraph",
      "text": "At selskapet har få ansatte eller lav omsetning, gir ikke i seg selv fritak fra kravene."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Hva er forskjellen på ENK og AS?"
    },
    {
      "type": "paragraph",
      "text": "Enkeltpersonforetak og aksjeselskaper har ulike regler knyttet til blant annet ansvar, regnskap og organisering. Når det gjelder elektronisk fakturering, er det imidlertid flere forhold enn organisasjonsformen som må vurderes."
    },
    {
      "type": "table",
      "caption": "Sammenligning av enkeltpersonforetak og aksjeselskap",
      "columns": [
        "Forhold",
        "Enkeltpersonforetak (ENK)",
        "Aksjeselskap (AS)"
      ],
      "rows": [
        [
          "Kan omfattes av nye krav til elektronisk fakturering",
          "Ja",
          "Ja"
        ],
        [
          "Automatisk unntatt på grunn av organisasjonsform",
          "Nei",
          "Nei"
        ],
        [
          "Regnskapsplikt etter regnskapsloven",
          "Avhenger av virksomheten og gjeldende vilkår",
          "Ja"
        ],
        [
          "Kundetype har betydning",
          "Ja",
          "Ja"
        ],
        [
          "Overgangsregler kan være relevante",
          "Ja",
          "Ja"
        ],
        [
          "Kan bruke PDF når strukturert elektronisk faktura ikke kreves",
          "Ja",
          "Ja"
        ]
      ],
      "scrollable": true
    },
    {
      "type": "paragraph",
      "text": "Det er også viktig å skille mellom bokføringsplikt, regnskapsplikt og registrering i Merverdiavgiftsregisteret."
    },
    {
      "type": "paragraph",
      "text": "Disse begrepene beskriver forskjellige plikter. At en virksomhet ikke er registrert i Merverdiavgiftsregisteret, betyr derfor ikke automatisk at den er unntatt fra kravene til elektronisk fakturering."
    },
    {
      "type": "processDiagram",
      "id": "A03-V02",
      "label": "Forenklet oversikt",
      "flows": [
        {
          "title": "Forhold som kan ha betydning",
          "steps": [
            "Virksomhet og organisasjonsform",
            "Bokføringsplikt og øvrige plikter",
            "Kundetype og transaksjon",
            "Mottakerens fakturamottak",
            "Overgangsregler og unntak",
            "Valg av fakturaformat"
          ]
        }
      ],
      "caption": "Forenklet oversikt over forhold som kan ha betydning for hvilke fakturakrav som gjelder for virksomheten din."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Hvem fakturerer du?"
    },
    {
      "type": "paragraph",
      "text": "For mange håndverkere er kundetypen et naturlig utgangspunkt når de skal undersøke hvilke fakturakrav som gjelder."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Faktura til privatpersoner – B2C"
    },
    {
      "type": "paragraph",
      "text": "Utfører du arbeid for en privatperson, for eksempel maling av en bolig, oppussing av et bad eller legging av parkett, gjelder ikke de nye B2B-kravene til elektronisk fakturering i seg selv for dette salget."
    },
    {
      "type": "paragraph",
      "text": "Du kan fortsatt bruke en vanlig PDF-faktura når det ikke gjelder andre krav til fakturaformatet, og fakturaen oppfyller de øvrige kravene til salgsdokumentasjon."
    },
    {
      "type": "textLink",
      "href": "/blogg/ehf-eller-pdf-faktura",
      "label": "forskjellen mellom EHF og PDF",
      "standalone": true
    },
    {
      "type": "paragraph",
      "text": "Det betyr at håndverkere med privatkunder ikke nødvendigvis må endre fakturaformat for alle oppdrag."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Faktura til andre bedrifter – B2B"
    },
    {
      "type": "linkedParagraph",
      "parts": [
        {
          "text": "Fakturerer du andre bokføringspliktige virksomheter, kan "
        },
        {
          "text": "de nye kravene til elektronisk fakturering fra 2027",
          "href": "/blogg/nye-krav-til-e-fakturering-2027"
        },
        {
          "text": " gjelde."
        }
      ]
    },
    {
      "type": "paragraph",
      "text": "Frem til 1. januar 2030 har det i praksis betydning om den bokføringspliktige mottakeren er registrert for mottak i ELMA eller et annet SMP-register som er godkjent av Peppol-nettverket."
    },
    {
      "type": "paragraph",
      "text": "Du må også ta hensyn til eventuelle overgangsregler og unntak."
    },
    {
      "type": "paragraph",
      "text": "For håndverkere som jobber som underentreprenører, eller som utfører arbeid for eiendomsselskaper og andre bedrifter, kan dette få betydning for en stor del av faktureringen."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Faktura til offentlige virksomheter – B2G"
    },
    {
      "type": "paragraph",
      "text": "Leverer du tjenester til en kommune, fylkeskommune eller statlig virksomhet, må du undersøke hvilke krav som gjelder for det aktuelle oppdraget."
    },
    {
      "type": "paragraph",
      "text": "Elektronisk fakturering er allerede etablert innen offentlige anskaffelser."
    },
    {
      "type": "paragraph",
      "text": "Offentlige kunder kan også stille krav til blant annet bestillingsnummer, kjøperreferanse og andre opplysninger som gjør det mulig å behandle fakturaen korrekt."
    },
    {
      "type": "table",
      "caption": "Kundetyper og fakturakrav",
      "columns": [
        "Kundetype",
        "Eksempel",
        "Hva bør du undersøke?"
      ],
      "rows": [
        [
          "Privatperson – B2C",
          "Oppussing av en privat bolig",
          "Vanlige fakturakrav og eventuelle andre formatkrav"
        ],
        [
          "Bedrift – B2B",
          "Arbeid som underentreprenør",
          "Bokføringsplikt, mottakerregistrering, overgangsregler og unntak"
        ],
        [
          "Offentlig virksomhet – B2G",
          "Vedlikehold av en kommunal bygning",
          "Gjeldende krav til elektronisk faktura og bestillingsreferanser"
        ]
      ],
      "scrollable": true
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Finnes det unntak for små bedrifter?"
    },
    {
      "type": "paragraph",
      "text": "Ja. Det finnes unntak og overgangsregler knyttet til de nye kravene."
    },
    {
      "type": "paragraph",
      "text": "Regelverket inneholder blant annet bestemmelser om enkelte virksomheter med lav omsetning. Det er imidlertid flere vilkår som må være oppfylt for at slike unntak skal kunne brukes."
    },
    {
      "type": "paragraph",
      "text": "Lav omsetning, manglende MVA-registrering eller organisering som enkeltpersonforetak er ikke alene tilstrekkelig til å avgjøre om virksomheten er unntatt."
    },
    {
      "type": "paragraph",
      "text": "Det er også viktig å skille mellom unntak fra elektronisk fakturering og unntak fra andre bokføringsplikter. Selv om virksomheten omfattes av et bestemt unntak, kan den fortsatt ha plikt til å dokumentere og oppbevare opplysninger om salget."
    },
    {
      "type": "paragraph",
      "text": "Er du usikker på om et unntak gjelder for virksomheten din, bør du undersøke gjeldende regler hos Skatteetaten eller avklare situasjonen med en regnskapsfører."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Praktiske eksempler fra håndverksbransjen"
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Eksempel 1: Maler med privatkunder"
    },
    {
      "type": "paragraph",
      "text": "En maler driver enkeltpersonforetak og maler en leilighet for en privatkunde."
    },
    {
      "type": "paragraph",
      "text": "Dette er et salg til en privatperson. De nye kravene til elektronisk fakturering mellom bokføringspliktige virksomheter gjelder derfor ikke i seg selv for denne fakturaen."
    },
    {
      "type": "paragraph",
      "text": "Maleren kan fortsatt lage og sende en PDF-faktura, forutsatt at øvrige krav er oppfylt."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Eksempel 2: Gulvlegger som underentreprenør"
    },
    {
      "type": "paragraph",
      "text": "En gulvlegger med enkeltpersonforetak utfører arbeid for et større byggefirma."
    },
    {
      "type": "paragraph",
      "text": "Begge virksomhetene er bokføringspliktige, byggefirmaet er registrert for mottak av elektroniske fakturaer, og det gjelder ingen relevante unntak."
    },
    {
      "type": "paragraph",
      "text": "Fra 2027 vil faktureringen i dette eksemplet være omfattet av de nye kravene til elektronisk fakturering."
    },
    {
      "type": "paragraph",
      "text": "At gulvleggeren driver ENK og ikke AS, endrer ikke dette."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Eksempel 3: Byggfirma organisert som AS"
    },
    {
      "type": "paragraph",
      "text": "Et mindre byggfirma utfører en kontorrenovering for en annen bokføringspliktig virksomhet som er registrert for mottak av elektroniske fakturaer."
    },
    {
      "type": "paragraph",
      "text": "Når det ikke gjelder relevante unntak eller dispensasjoner, må faktureringen tilpasses de nye kravene fra 2027."
    },
    {
      "type": "paragraph",
      "text": "Byggfirmaet kan samtidig ha andre oppdrag for privatpersoner der PDF fortsatt er et egnet fakturaformat."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Eksempel 4: Bedriftskunde uten elektronisk fakturamottak"
    },
    {
      "type": "paragraph",
      "text": "En håndverker skal fakturere en bedriftskunde i 2027. Kunden er ikke registrert for mottak av elektroniske fakturaer i ELMA eller et annet Peppol-godkjent SMP-register."
    },
    {
      "type": "paragraph",
      "text": "I overgangsperioden kan andre fakturaformater være aktuelle, avhengig av hvilke krav som gjelder for transaksjonen."
    },
    {
      "type": "paragraph",
      "text": "Håndverkeren bør derfor kontrollere kundens mottaksstatus og avklare fakturakravene før fakturaen sendes."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Eksempel 5: Oppdrag for en kommune"
    },
    {
      "type": "paragraph",
      "text": "Et mindre håndverksfirma utfører vedlikeholdsarbeid på en kommunal bygning."
    },
    {
      "type": "paragraph",
      "text": "Firmaet må undersøke kommunens fakturakrav, inkludert krav til elektronisk faktura, bestillingsnummer og eventuelle referanser."
    },
    {
      "type": "paragraph",
      "text": "Dette er et eksempel på at elektronisk fakturering kan være relevant allerede før de nye B2B-kravene trer i kraft."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Hva bør bedriften din gjøre før 2027?"
    },
    {
      "type": "paragraph",
      "text": "Du trenger ikke vente til de nye kravene trer i kraft med å forberede virksomheten."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "1. Få oversikt over kundene dine"
    },
    {
      "type": "paragraph",
      "text": "Undersøk hvor stor del av arbeidet ditt som utføres for privatpersoner, bedrifter og offentlige virksomheter."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "2. Kontroller kundeopplysningene"
    },
    {
      "type": "paragraph",
      "text": "Sørg for at du har korrekte kundenavn, organisasjonsnumre der det er relevant, adresser og nødvendige fakturareferanser."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "3. Undersøk hvordan bedriftskundene mottar fakturaer"
    },
    {
      "type": "paragraph",
      "text": "Kontroller hvilke kunder som er registrert for mottak av elektroniske fakturaer, og om de har spesielle fakturakrav."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "4. Få oversikt over fakturagrunnlaget"
    },
    {
      "type": "paragraph",
      "text": "Samle informasjon om utført arbeid, arbeidstimer, materialer, avtalte priser og eventuelle tilleggsarbeider."
    },
    {
      "type": "paragraph",
      "text": "Et godt fakturagrunnlag er viktig uansett hvilket format fakturaen skal sendes i."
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
      "text": "5. Undersøk hvilke regler som gjelder for virksomheten"
    },
    {
      "type": "paragraph",
      "text": "Avklar om virksomheten omfattes av de nye kravene, og om det finnes relevante overgangsregler eller unntak."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "6. Velg digitale verktøy som passer arbeidsflyten din"
    },
    {
      "type": "paragraph",
      "text": "Undersøk hvordan du kan samle kundeopplysninger, prosjekter, timelister og fakturaer på en oversiktlig måte."
    },
    {
      "type": "paragraph",
      "text": "God fakturering begynner før fakturaen sendes."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Jobbleder forbereder EHF-fakturering"
    },
    {
      "type": "paragraph",
      "text": "For håndverkere og små bedrifter handler fakturering om mer enn å opprette et dokument."
    },
    {
      "type": "paragraph",
      "text": "Før fakturaen kan lages, må du ofte ha oversikt over kunden, prosjektet, utført arbeid, arbeidstimer og avtalte priser."
    },
    {
      "type": "paragraph",
      "text": "Jobbleder er utviklet for å gjøre denne arbeidsflyten enklere."
    },
    {
      "type": "paragraph",
      "text": "I dagens Jobbleder kan du blant annet:"
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "/fakturaprogram-gratis",
      "label": "dagens fakturaprogram"
    },
    {
      "type": "list",
      "items": [
        "Administrere kunder og prosjekter.",
        "Registrere utført arbeid og arbeidstimer.",
        "Opprette timelister.",
        "Lage tilbud og kontrakter.",
        "Opprette fakturaer.",
        "Laste ned dokumenter som PDF."
      ]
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
      "text": "EHF-fakturering er under utvikling og er foreløpig ikke tilgjengelig i Jobbleder."
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "/ehf-faktura",
      "label": "EHF-fakturering i Jobbleder"
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Vanlige spørsmål om EHF for ENK og AS"
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Må alle enkeltpersonforetak sende EHF-faktura fra 2027?"
    },
    {
      "type": "paragraph",
      "text": "Nei, ikke alle enkeltpersonforetak og ikke alle fakturaer omfattes automatisk. Du må blant annet ta hensyn til virksomhetens plikter, kundetypen, mottakerens registrering og eventuelle unntak."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Må små aksjeselskaper sende elektroniske fakturaer?"
    },
    {
      "type": "paragraph",
      "text": "Små aksjeselskaper kan omfattes av de samme kravene til elektronisk fakturering som større virksomheter. Størrelsen på selskapet gir ikke i seg selv fritak."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Må jeg sende EHF hvis jeg ikke er MVA-registrert?"
    },
    {
      "type": "paragraph",
      "text": "Manglende MVA-registrering betyr ikke automatisk at du er unntatt fra kravene. Det må vurderes ut fra hvilke regler og vilkår som gjelder for virksomheten og transaksjonen."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Kan jeg fortsatt sende PDF-faktura til privatpersoner?"
    },
    {
      "type": "paragraph",
      "text": "Ja, de nye B2B-kravene innebærer ikke i seg selv at PDF-fakturaer til privatpersoner blir forbudt. Fakturaen må fortsatt oppfylle øvrige gjeldende krav."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Er EHF det eneste elektroniske fakturaformatet som kan brukes?"
    },
    {
      "type": "paragraph",
      "text": "Nei. I perioden 1. januar 2027 til 31. desember 2029 kan partene avtale å bruke andre elektroniske fakturaformater enn de godkjente standardene. Formatet må oppfylle kravene i bokføringsloven til strukturert elektronisk faktura som er egnet for automatisert behandling."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Når blir det krav om å motta elektroniske fakturaer?"
    },
    {
      "type": "paragraph",
      "text": "Det generelle kravet om mottak av elektroniske fakturaer trer i kraft 1. januar 2030, med relevante unntak. Kravet om å utstede elektroniske fakturaer innføres tidligere."
    },
    {
      "type": "heading",
      "level": 3,
      "text": "Kan jeg sende EHF-faktura fra Jobbleder?"
    },
    {
      "type": "paragraph",
      "text": "Ikke ennå. Jobbleder forbereder støtte for EHF-fakturering. I dagens løsning kan du opprette fakturaer og laste dem ned som PDF."
    },
    {
      "type": "paragraph",
      "text": "Denne artikkelen gir generell informasjon om elektronisk fakturering og erstatter ikke individuell juridisk eller regnskapsfaglig rådgivning. Undersøk alltid hvilke regler som gjelder for virksomheten din."
    },
    {
      "type": "heading",
      "level": 2,
      "text": "Kilder og videre lesning"
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/krav-til-a-utstede-elektronisk-faktura-fra-1.-januar-2027--sporsmal-og-svar/",
      "label": "Skatteetaten – Krav til å utstede elektronisk faktura fra 1. januar 2027 – spørsmål og svar"
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "https://www.skatteetaten.no/nn/rettskjelder/type/uttalelser/uttalelser/forskrifter-til-lovendringer-om-digital-bokforing-og-e-fakturering/",
      "label": "Skatteetaten – Forskrifter til lovendringer om digital bokføring og e-fakturering"
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "https://www.regjeringen.no/no/dokumenter/prop.-44-l-20252026/id3152698/",
      "label": "Finansdepartementet – Prop. 44 L (2025–2026)"
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "https://www.anskaffelser.no/kategorispesifikk-veiledning/fagsystemer-digitale-anskaffelser/elektronisk-handelsformat-ehf",
      "label": "DFØ – Elektronisk handelsformat (EHF)"
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "https://lovdata.no/dokument/LTI/lov/2026-06-19-39",
      "label": "Lovdata – Lovendringer om digital bokføring og e-fakturering"
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "https://lovdata.no/dokument/LTI/forskrift/2026-06-19-1154",
      "label": "Lovdata – Ikraftsetting av lovendringene"
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "https://www.regjeringen.no/no/dokumenter/forskrift-om-overgangsregel-til-lov-19.-juni-2026-nr.-39-om-endringer-i-bokforingsloven-og-enkelte-andre-lover-pa-finansmarkedsomradet-pliktig-digital-bokforing-og-e-fakturering-mv/id3173726/",
      "label": "Finansdepartementet – Overgangsregel for mottak av elektroniske fakturaer"
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "https://lovdata.no/dokument/LTI/forskrift/2026-09-29-1933",
      "label": "Lovdata – Endringer i bokføringsforskriften"
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "https://lovdata.no/dokument/NL/lov/1998-07-17-56/KAPITTEL_1",
      "label": "Lovdata – Regnskapsloven: regnskapspliktige"
    },
    {
      "type": "textLink",
      "standalone": true,
      "href": "https://www.anskaffelser.no/nn/anskaffelsesregelverk/krav-til-digitalisering-i-offentleg-regelverk",
      "label": "DFØ – Krav til digitalisering i offentleg regelverk"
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
