/**
 * Testi della pagina distributori, italiano e inglese.
 *
 * Un testo può essere una stringa oppure un elenco di parti, per includere
 * i segnaposto della bozza: { tbd: "..." } rende il riquadro azzurro con i
 * dati ancora da confermare, { req: true } l'asterisco rosso.
 */

const sharedLinks = {
  resellers: "https://b2b.tiberino.com/pages/vantaggi-partner",
  b2b: "https://b2b.tiberino.com",
  privacy: "https://tiberino.com/policies/privacy-policy",
  terms: "https://tiberino.com/policies/terms-of-service",
  email: "info@tiberino.com",
};

const paths = {
  it: "/diventa-partner",
  en: "/en/become-partner",
};

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://dp.tiberino.com"
).replace(/\/$/, "");

export function absoluteUrl(path) {
  return `${siteUrl}${path}`;
}

export const partnerContent = {
  it: {
    locale: "it",
    htmlLang: "it",
    path: paths.it,
    links: sharedLinks,
    alternate: { href: paths.en, label: "English", short: "EN" },
    meta: {
      title: "Diventa partner Tiberino - Programma distributori",
      description:
        "Candidati come distributore Tiberino 1888 per il tuo paese: un partner per ogni mercato, esclusiva territoriale su richiesta.",
    },
    header: {
      resellers: "Hai un negozio? Vai all’area rivenditori",
      apply: "Candidati",
    },
    hero: {
      kicker: "Tiberino 1888 — Programma distributori",
      title: "Porta Tiberino nel tuo paese,",
      titleEm: "da distributore.",
      lead:
        "Per ogni mercato scegliamo un partner con cui costruire il marchio nel tempo: un’azienda strutturata, con clienti attivi e un piano di sviluppo. Il percorso inizia con una candidatura completa e prosegue con una call conoscitiva.",
      cta: "Presenta la tua candidatura",
      micro:
        "Rispondiamo a tutte le candidature complete. Ti assistiamo in italiano, inglese, francese e tedesco.",
      imageAlt: "Confezioni Tiberino Primi Gourmet su fondo rosso",
    },
    path: {
      label: "Il percorso in sintesi",
      steps: [
        "Candidatura completa",
        "Valutazione",
        "Call conoscitiva",
        "Accordo e primo ordine",
      ],
    },
    who: {
      kicker: "Chi cerchiamo",
      title: "Un partner che conosce il suo mercato",
      intro:
        "Un distributore Tiberino rappresenta il marchio in un intero territorio. Per questo valutiamo ogni candidatura su quattro elementi concreti.",
      cards: [
        {
          icon: "building",
          title: "Un’azienda registrata",
          text:
            "Con partita IVA o numero di registrazione valido nel tuo paese, e una sede operativa.",
        },
        {
          icon: "people",
          title: "Clienti già attivi",
          text:
            "Una rete di negozi, ristorazione, catene o canali online a cui vendi oggi.",
        },
        {
          icon: "bars",
          title: "Un’idea chiara dei prezzi",
          text:
            "Sai in quale fascia collocare il prodotto e a quale prezzo arriverà al pubblico.",
        },
        {
          icon: "chat",
          title: "Trasparenza",
          text:
            "Ci racconti chi sei, cosa fai e come lavori. Noi facciamo lo stesso con te.",
        },
      ],
      fork: {
        strong: "Hai un negozio e vuoi vendere Tiberino ai tuoi clienti?",
        text:
          "Il percorso adatto a te è l’area rivenditori: richiedi l’accesso B2B e ordini online.",
        cta: "Vai all’area rivenditori",
      },
    },
    steps: {
      kicker: "Il percorso",
      title: "Quattro passaggi, in quest’ordine",
      items: [
        {
          title: "Candidatura",
          text:
            "Compili il modulo in fondo a questa pagina, in tutte le sue parti. È la base su cui lavoriamo.",
        },
        {
          title: "Valutazione",
          text: [
            "Il nostro team legge la candidatura e ti risponde ",
            { tbd: "entro quanti giorni lavorativi" },
          ],
        },
        {
          title: "Call conoscitiva",
          text:
            "Ci incontriamo in video: il tuo mercato, i tuoi clienti, i tuoi obiettivi, la nostra gamma e il nostro modo di lavorare.",
        },
        {
          title: "Accordo e primo ordine",
          text: [
            "Definiamo insieme condizioni, listino distributori e primo ordine. ",
            { tbd: "eventuali dettagli" },
          ],
        },
      ],
    },
    ask: {
      kicker: "Cosa ti chiediamo",
      title: "Sei informazioni, prima della call",
      intro:
        "Con queste informazioni la call diventa utile per entrambi: arriviamo preparati sul tuo mercato e possiamo parlare subito di cose concrete.",
      items: [
        {
          title: "Chi sei",
          text: "Azienda, sede, partita IVA, persona di riferimento.",
        },
        {
          title: "Cosa fai",
          text: "La tua attività, da quanto tempo, i marchi che tratti oggi.",
        },
        {
          title: "A chi vendi",
          text: "Il tipo di clienti che servi e quanti sono.",
        },
        {
          title: "Come vendi",
          text: "Rete commerciale, negozi propri, e-commerce, marketplace.",
        },
        {
          title: "Dove vuoi vendere",
          text: "Il paese o l’area per cui ti candidi.",
        },
        {
          title: "A quali prezzi",
          text:
            "La fascia di prezzo dei tuoi prodotti e i prezzi che intendi applicare a Tiberino.",
        },
      ],
    },
    exclusive: {
      kicker: "Esclusiva territoriale",
      title: "L’esclusiva si costruisce su un impegno reciproco",
      intro:
        "Puoi chiedere l’esclusiva per il tuo paese o la tua area. La valutiamo dopo la call conoscitiva e la leghiamo a due condizioni, uguali per tutti.",
      conditions: [
        {
          title: "Quantità concordate",
          text: [
            "L’esclusiva è vincolata a volumi di acquisto definiti insieme, in proporzione al tuo mercato. ",
            { tbd: "eventuali soglie di riferimento" },
          ],
        },
        {
          title: "Un piano biennale",
          text:
            "Costruiamo insieme un piano di lavoro di due anni: obiettivi, canali, azioni sul territorio e momenti di verifica.",
        },
      ],
    },
    offer: {
      kicker: "Cosa trovi in Tiberino",
      title: "Un marchio pronto per lo scaffale",
      items: [
        {
          icon: "plate",
          title: "Un prodotto che si spiega da solo",
          text:
            "Primi piatti italiani completi: pasta o riso con gli ingredienti già dosati nella stessa confezione.",
        },
        {
          icon: "box",
          title: "Una gamma ampia",
          text:
            "Pasta, risotti, zuppe, cous cous, linea Vegan Gourmand, taralli, olio e condimenti, box regalo.",
        },
        {
          icon: "display",
          title: "Espositori e materiali",
          text: [
            "Strumenti per presentare la linea nei punti vendita dei tuoi clienti. ",
            { tbd: "materiali disponibili per i distributori" },
          ],
        },
        {
          icon: "globe",
          title: "Un interlocutore diretto",
          text:
            "Un marchio dal 1888 e un team che ti segue in italiano, inglese, francese e tedesco.",
        },
      ],
      imageAlt:
        "Espositore Tiberino da terra con sei ricette della linea Primi Gourmet",
      caption: "L’espositore da terra e sei ricette della linea.",
      pending: {
        tbd: "Blocco da aggiungere: elenco o mappa dei paesi dove cerchiamo un distributore e di quelli già assegnati",
      },
    },
    form: {
      kicker: "La tua candidatura",
      title: "Raccontaci la tua azienda",
      intro: [
        "Sei parti, circa ",
        { tbd: "minuti" },
        " di compilazione. Più la candidatura è precisa, più rapida è la nostra risposta. I campi con ",
        { req: true },
        " sono obbligatori.",
      ],
      sectionTitles: {
        "chi-sei": "Chi sei",
        "cosa-fai": "Cosa fai",
        "a-chi-vendi": "A chi vendi",
        "come-vendi": "Come e dove vendi",
        prezzi: "A quali prezzi",
        piano: "Il tuo piano",
      },
      labels: {
        ragione: "Ragione sociale",
        piva: "Partita IVA o numero di registrazione",
        paeseSede: "Paese della sede",
        citta: "Città e indirizzo",
        sito: "Sito web",
        anno: "Anno di fondazione",
        referente: "Nome e ruolo del referente",
        email: "Email aziendale",
        telefono: "Telefono o WhatsApp",
        lingua: "Lingua per la call",
        tipoAttivita: "Tipo di attività",
        anni: "Da quanti anni operi nel settore",
        team: "Persone nella rete commerciale",
        marchi: "Marchi che distribuisci oggi",
        magazzino: "Magazzino",
        fatturato: "Fatturato annuo",
        clienti: "I tuoi clienti",
        nClienti: "Numero di clienti attivi",
        topClienti: "Principali clienti o insegne",
        territorio: "Paese o area per cui ti candidi",
        copertura: "Zone che copri oggi",
        canali: "Canali di vendita",
        urlEcom:
          "Se vendi online, indirizzo del sito o dei negozi sui marketplace",
        fascia: "Fascia di prezzo dei prodotti che tratti",
        ricarico: "Ricarico che applichi di solito ai tuoi clienti",
        prezzoPubblico: "Prezzo al pubblico che prevedi per una confezione",
        prezzoRivenditori: "Prezzo che prevedi verso i tuoi rivenditori",
        piano: "Come pensi di sviluppare Tiberino nel tuo mercato",
        volumi: "Volumi che prevedi nel primo anno",
        esclusiva: "Vuoi chiedere l’esclusiva?",
      },
      hints: {
        marchi: "in particolare alimentari e italiani",
        fatturato: "fascia",
      },
      notes: {
        fatturato: { tbd: "fasce da definire" },
        esclusiva:
          "L’esclusiva è vincolata a quantità concordate e a un piano biennale.",
      },
      placeholders: {
        prezzoPubblico: "importo e valuta",
        prezzoRivenditori: "importo e valuta",
      },
      options: {
        lingua: ["Italiano", "English", "Français", "Deutsch"],
        tipoAttivita: [
          "Importatore e distributore food",
          "Grossista",
          "Catena di negozi",
          "E-commerce",
          "Agenzia di rappresentanza",
          "Altro",
        ],
        magazzino: ["Proprio", "In outsourcing", "Da organizzare"],
        fatturato: ["fascia 1", "fascia 2", "fascia 3"],
        clienti: [
          "Negozi di specialità e gastronomie",
          "Enoteche",
          "Supermercati e catene",
          "Ristorazione e hotel",
          "Regalistica aziendale",
          "Consumatori finali",
        ],
        canali: [
          "Agenti e venditori",
          "Negozi propri",
          "E-commerce proprio",
          "Marketplace",
          "Fiere ed eventi",
        ],
        fascia: ["Convenienza", "Media", "Premium", "Lusso"],
        esclusiva: [
          "Per ora la collaborazione senza esclusiva",
          "Sì, per il mio paese",
          "Sì, per un’area specifica",
        ],
      },
      selectPlaceholder: "Seleziona",
      consent: {
        before: "Ho letto l’",
        privacy: "informativa sulla privacy",
        after:
          " e autorizzo Tiberino a contattarmi per valutare la mia candidatura.",
      },
      submit: "Invia la candidatura",
      sending: "Invio in corso…",
      messages: {
        loading: "Invio della candidatura in corso…",
        missing: "Compila tutti i campi obbligatori prima di inviare.",
        consent: "È necessario accettare l’informativa sulla privacy.",
        captcha: "Completa la verifica di sicurezza prima di inviare.",
        generic:
          "Non è stato possibile inviare la candidatura. Riprova più tardi.",
        success:
          "Candidatura inviata. Ti risponderemo all’indirizzo email che ci hai indicato.",
      },
    },
    faq: {
      kicker: "Prima di candidarti",
      title: "Le domande più frequenti",
      items: [
        {
          q: "Ho un solo negozio: posso candidarmi?",
          a: "Per i negozi abbiamo l’area rivenditori, con accesso B2B e ordini online. La distribuzione riguarda chi serve altri punti vendita in un territorio.",
        },
        {
          q: "Il mio paese ha già un distributore?",
          a: [
            {
              tbd: "elenco dei paesi assegnati, oppure “te lo comunichiamo nella risposta”",
            },
          ],
        },
        {
          q: "Quando si parla di esclusiva?",
          a: "Dopo la call conoscitiva. È vincolata a quantità concordate e a un piano di lavoro biennale.",
        },
        {
          q: "Quando vedo listino e condizioni?",
          a: "Durante il percorso, dopo la call conoscitiva.",
        },
        {
          q: "In che lingua si svolge la call?",
          a: "In italiano, inglese, francese o tedesco, a tua scelta.",
        },
        {
          q: "Quanto dura la valutazione?",
          a: [{ tbd: "tempi di risposta" }],
        },
      ],
      cta: "Presenta la tua candidatura",
    },
    footer: {
      copyright: "TIBERINO 1888",
      poweredBy: "Powered by SudAlimenta Srl",
      navLabel: "Informative Tiberino",
      policies: [
        ["Informativa sui rimborsi", "https://tiberino.com/policies/refund-policy"],
        ["Informativa sulla privacy", "https://tiberino.com/policies/privacy-policy"],
        [
          "Termini e condizioni del servizio",
          "https://tiberino.com/policies/terms-of-service",
        ],
        ["Informativa sulle spedizioni", "https://tiberino.com/policies/shipping-policy"],
        ["Recapiti", "https://tiberino.com/policies/contact-information"],
        ["Informativa legale", "https://tiberino.com/policies/legal-notice"],
        ["Preferenze cookie", "https://tiberino.com/policies/#shopifyReshowConsentBanner"],
      ],
    },
  },

  en: {
    locale: "en",
    htmlLang: "en",
    path: paths.en,
    links: sharedLinks,
    alternate: { href: paths.it, label: "Italiano", short: "IT" },
    meta: {
      title: "Become a Tiberino partner - Distributor programme",
      description:
        "Apply to distribute Tiberino 1888 in your country: one partner per market, territorial exclusivity on request.",
    },
    header: {
      resellers: "Do you run a shop? Go to the retailer area",
      apply: "Apply",
    },
    hero: {
      kicker: "Tiberino 1888 — Distributor programme",
      title: "Bring Tiberino to your country,",
      titleEm: "as a distributor.",
      lead:
        "For each market we choose one partner to build the brand with over time: an established company, with active customers and a development plan. The process starts with a complete application and continues with an introductory call.",
      cta: "Submit your application",
      micro:
        "We reply to every complete application. We support you in Italian, English, French and German.",
      imageAlt: "Tiberino Primi Gourmet packs on a red background",
    },
    path: {
      label: "The process at a glance",
      steps: [
        "Complete application",
        "Evaluation",
        "Introductory call",
        "Agreement and first order",
      ],
    },
    who: {
      kicker: "Who we are looking for",
      title: "A partner who knows their market",
      intro:
        "A Tiberino distributor represents the brand across an entire territory. That is why we assess every application on four concrete points.",
      cards: [
        {
          icon: "building",
          title: "A registered company",
          text:
            "With a valid VAT or registration number in your country, and an operational base.",
        },
        {
          icon: "people",
          title: "Customers already in place",
          text:
            "A network of shops, food service, chains or online channels you sell to today.",
        },
        {
          icon: "bars",
          title: "A clear view on pricing",
          text:
            "You know where the product sits in the market and the price it will reach the public at.",
        },
        {
          icon: "chat",
          title: "Transparency",
          text:
            "You tell us who you are, what you do and how you work. We do the same with you.",
        },
      ],
      fork: {
        strong: "Do you run a shop and want to sell Tiberino to your customers?",
        text:
          "The right route for you is the retailer area: request B2B access and order online.",
        cta: "Go to the retailer area",
      },
    },
    steps: {
      kicker: "The process",
      title: "Four steps, in this order",
      items: [
        {
          title: "Application",
          text:
            "You fill in the form at the bottom of this page, in full. It is the basis we work from.",
        },
        {
          title: "Evaluation",
          text: [
            "Our team reads your application and replies ",
            { tbd: "within how many working days" },
          ],
        },
        {
          title: "Introductory call",
          text:
            "We meet on video: your market, your customers, your targets, our range and the way we work.",
        },
        {
          title: "Agreement and first order",
          text: [
            "Together we set the terms, the distributor price list and the first order. ",
            { tbd: "any further details" },
          ],
        },
      ],
    },
    ask: {
      kicker: "What we ask of you",
      title: "Six pieces of information, before the call",
      intro:
        "With this information the call becomes useful for both of us: we arrive prepared on your market and can get straight to concrete matters.",
      items: [
        {
          title: "Who you are",
          text: "Company, base, VAT number, contact person.",
        },
        {
          title: "What you do",
          text:
            "Your business, how long you have been running it, the brands you carry today.",
        },
        {
          title: "Who you sell to",
          text: "The type of customers you serve and how many.",
        },
        {
          title: "How you sell",
          text: "Sales network, own shops, e-commerce, marketplaces.",
        },
        {
          title: "Where you want to sell",
          text: "The country or area you are applying for.",
        },
        {
          title: "At which prices",
          text:
            "The price range of your products and the prices you intend to apply to Tiberino.",
        },
      ],
    },
    exclusive: {
      kicker: "Territorial exclusivity",
      title: "Exclusivity is built on a mutual commitment",
      intro:
        "You can ask for exclusivity for your country or your area. We assess it after the introductory call and tie it to two conditions, the same for everyone.",
      conditions: [
        {
          title: "Agreed quantities",
          text: [
            "Exclusivity is tied to purchase volumes defined together, in proportion to your market. ",
            { tbd: "any reference thresholds" },
          ],
        },
        {
          title: "A two-year plan",
          text:
            "We build a two-year work plan together: targets, channels, activity on the ground and review points.",
        },
      ],
    },
    offer: {
      kicker: "What you get with Tiberino",
      title: "A brand ready for the shelf",
      items: [
        {
          icon: "plate",
          title: "A product that explains itself",
          text:
            "Complete Italian first courses: pasta or rice with the ingredients already measured in the same pack.",
        },
        {
          icon: "box",
          title: "A broad range",
          text:
            "Pasta, risottos, soups, couscous, the Vegan Gourmand line, taralli, oil and condiments, gift boxes.",
        },
        {
          icon: "display",
          title: "Displays and materials",
          text: [
            "Tools to present the line in your customers’ points of sale. ",
            { tbd: "materials available to distributors" },
          ],
        },
        {
          icon: "globe",
          title: "A direct contact",
          text:
            "A brand since 1888 and a team that supports you in Italian, English, French and German.",
        },
      ],
      imageAlt:
        "Tiberino floor display with six recipes from the Primi Gourmet line",
      caption: "The floor display and six recipes from the line.",
      pending: {
        tbd: "Block to add: list or map of the countries where we are looking for a distributor and of those already assigned",
      },
    },
    form: {
      kicker: "Your application",
      title: "Tell us about your company",
      intro: [
        "Six parts, about ",
        { tbd: "minutes" },
        " to fill in. The more precise your application, the faster our reply. Fields marked ",
        { req: true },
        " are required.",
      ],
      sectionTitles: {
        "chi-sei": "Who you are",
        "cosa-fai": "What you do",
        "a-chi-vendi": "Who you sell to",
        "come-vendi": "How and where you sell",
        prezzi: "At which prices",
        piano: "Your plan",
      },
      labels: {
        ragione: "Company name",
        piva: "VAT or registration number",
        paeseSede: "Country of your head office",
        citta: "City and address",
        sito: "Website",
        anno: "Year founded",
        referente: "Name and role of the contact person",
        email: "Company email",
        telefono: "Phone or WhatsApp",
        lingua: "Language for the call",
        tipoAttivita: "Type of business",
        anni: "Years of experience in the sector",
        team: "People in your sales network",
        marchi: "Brands you distribute today",
        magazzino: "Warehouse",
        fatturato: "Annual turnover",
        clienti: "Your customers",
        nClienti: "Number of active customers",
        topClienti: "Main customers or retail chains",
        territorio: "Country or area you are applying for",
        copertura: "Areas you cover today",
        canali: "Sales channels",
        urlEcom:
          "If you sell online, the address of your site or marketplace shops",
        fascia: "Price range of the products you carry",
        ricarico: "Mark-up you usually apply to your customers",
        prezzoPubblico: "Retail price you expect for one pack",
        prezzoRivenditori: "Price you expect towards your retailers",
        piano: "How you plan to develop Tiberino in your market",
        volumi: "Volumes you expect in the first year",
        esclusiva: "Do you want to ask for exclusivity?",
      },
      hints: {
        marchi: "food and Italian brands in particular",
        fatturato: "range",
      },
      notes: {
        fatturato: { tbd: "ranges to be defined" },
        esclusiva:
          "Exclusivity is tied to agreed quantities and to a two-year plan.",
      },
      placeholders: {
        prezzoPubblico: "amount and currency",
        prezzoRivenditori: "amount and currency",
      },
      options: {
        lingua: ["Italiano", "English", "Français", "Deutsch"],
        tipoAttivita: [
          "Food importer and distributor",
          "Wholesaler",
          "Retail chain",
          "E-commerce",
          "Sales agency",
          "Other",
        ],
        magazzino: ["Our own", "Outsourced", "To be set up"],
        fatturato: ["range 1", "range 2", "range 3"],
        clienti: [
          "Specialty food shops and delis",
          "Wine shops",
          "Supermarkets and chains",
          "Food service and hotels",
          "Corporate gifting",
          "End consumers",
        ],
        canali: [
          "Agents and sales reps",
          "Own shops",
          "Own e-commerce",
          "Marketplaces",
          "Trade fairs and events",
        ],
        fascia: ["Value", "Mid-range", "Premium", "Luxury"],
        esclusiva: [
          "For now, a partnership without exclusivity",
          "Yes, for my country",
          "Yes, for a specific area",
        ],
      },
      selectPlaceholder: "Select",
      consent: {
        before: "I have read the ",
        privacy: "privacy policy",
        after:
          " and authorise Tiberino to contact me to assess my application.",
      },
      submit: "Send the application",
      sending: "Sending…",
      messages: {
        loading: "Sending your application…",
        missing: "Please fill in all the required fields before sending.",
        consent: "You need to accept the privacy policy.",
        captcha: "Please complete the security check before sending.",
        generic: "We could not send your application. Please try again later.",
        success: "Application sent. We will reply to the email address you gave us.",
      },
    },
    faq: {
      kicker: "Before you apply",
      title: "Frequently asked questions",
      items: [
        {
          q: "I only have one shop: can I apply?",
          a: "For shops we have the retailer area, with B2B access and online orders. Distribution is for those who supply other points of sale across a territory.",
        },
        {
          q: "Does my country already have a distributor?",
          a: [
            {
              tbd: "list of assigned countries, or “we will tell you in our reply”",
            },
          ],
        },
        {
          q: "When do we discuss exclusivity?",
          a: "After the introductory call. It is tied to agreed quantities and to a two-year work plan.",
        },
        {
          q: "When do I see the price list and terms?",
          a: "During the process, after the introductory call.",
        },
        {
          q: "Which language is the call held in?",
          a: "In Italian, English, French or German, as you prefer.",
        },
        {
          q: "How long does the evaluation take?",
          a: [{ tbd: "response times" }],
        },
      ],
      cta: "Submit your application",
    },
    footer: {
      copyright: "TIBERINO 1888",
      poweredBy: "Powered by SudAlimenta Srl",
      navLabel: "Tiberino policies",
      policies: [
        ["Refund Policy", "https://tiberino.com/policies/refund-policy"],
        ["Privacy Policy", "https://tiberino.com/policies/privacy-policy"],
        ["Terms of Service", "https://tiberino.com/policies/terms-of-service"],
        ["Shipping Policy", "https://tiberino.com/policies/shipping-policy"],
        ["Contact Information", "https://tiberino.com/policies/contact-information"],
        ["Legal Notice", "https://tiberino.com/policies/legal-notice"],
        ["Cookie Preferences", "https://tiberino.com/policies/#shopifyReshowConsentBanner"],
      ],
    },
  },
};
