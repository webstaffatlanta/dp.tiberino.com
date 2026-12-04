import "./retailer.css";

/**
 * Landing rivenditori per i mercati esteri, versione inglese.
 * Struttura e testi della bozza approvata; i riquadri azzurri (.tbd)
 * sono le note interne ancora da sostituire con il dato confermato.
 */

const logoUrl =
  "https://labs.atlantasrl.com/tiberino/wp-content/uploads/2026/04/tiberino_logo_1_2025-copia.webp";

const loginUrl =
  "https://b2b.tiberino.com/customer_authentication/login?return_to=%2Fpages%2Fcompleta-accesso-b2b";

/* Il modulo di richiesta accesso è la pagina di contatto inglese di questo sito. */
const applyUrl = "/en";
const distributorUrl = "/diventa-partner";

const facts = [
  { value: "Italy", label: "where every recipe is created and made" },
  { value: "1888", label: "the year our story began" },
  { value: "10–18 min", label: "from pack to plate" },
  { value: "Serves 2", label: "one 200 g pack" },
  { value: { tbd: "lingue" }, label: "cooking instructions on the pack" },
];

const comparison = {
  columns: ["Dried pasta and a jar of sauce", "Ready meal", "Tiberino"],
  rows: [
    [
      "The recipe",
      "Generic, the same everywhere",
      "Mass-produced",
      "A regional Italian recipe, with a name and a home town",
    ],
    [
      "The ingredients",
      "Bought separately and measured by the cook",
      "Pre-cooked",
      "All in the pack, already measured",
    ],
    [
      "The result",
      "Depends on the cook",
      "A reheated meal",
      "The same every time, freshly cooked",
    ],
    [
      "What the cook needs to know",
      "Timings, quantities, technique",
      "Nothing",
      "How to follow the instructions",
    ],
    [
      "On your shelf",
      "Two products to pair",
      "Chiller or freezer space",
      "One ambient pack with a long shelf life",
    ],
  ],
};

const steps3 = [
  { title: "Pour", text: "the contents of the pack" },
  { title: "Cook", text: "for 10 to 18 minutes, depending on the recipe" },
  { title: "Enjoy", text: "an Italian dish for two" },
];

const reasons = [
  {
    title: "It sells without a cooking lesson",
    text: "One sentence at the counter is enough, even from staff who are new to Italian food:",
    quote: "It’s a complete Italian dish: pour, cook, serve. It works every time.",
  },
  {
    title: "A dish that works brings customers back",
    text: "A customer who gets a good result the first time has a reason to return and try another recipe.",
  },
  {
    title: "Authenticity you can see",
    text: "Made in Italy, a brand since 1888, recipes named after their home towns: Bari, Rome, Genoa, Capri.",
  },
  {
    title: "It is a gift already",
    text: "An Italian dinner in a pack, on its own or in our gift boxes, alongside a bottle of wine or olive oil.",
  },
];

const regions = [
  {
    place: "Bari",
    dish: "Spaghetti all’Assassina",
    note: "And orecchiette with broccoli and sun-dried tomato",
  },
  {
    place: "Rome",
    dish: "Bucatini all’Amatriciana",
    note: "And Roman-style artichoke risotto",
  },
  {
    place: "Genoa",
    dish: "Linguine with basil pesto",
    note: "Bronze-die pasta, Genoese style",
  },
  { place: "Milan", dish: "Saffron risotto", note: "Risotto alla Milanese" },
  {
    place: "Capri and Sorrento",
    dish: "Lemon risotto",
    note: "And linguine alla Sorrentina",
  },
  {
    place: "Sicily",
    dish: "Bavette alla Trapanese",
    note: "And Sicilian-style couscous with vegetables",
  },
  { place: "Matera", dish: "Crapiata", note: "The ancient pulse soup" },
  {
    place: "For everyone",
    dish: "Vegan Gourmand",
    note: "Italian recipes in a vegan version",
  },
];

const entries = [
  {
    image: "/en-partner/kit-assassina.jpg",
    alt: "Spaghetti all’Assassina Starter Kit: red display stand and a pack",
    tag: "One hero recipe",
    title: "Spaghetti all’Assassina Starter Kit",
    text: "A dedicated display stand and 8 cases of 10 packs of Bari’s signature dish.",
    forWhom: "For shops that want to start with one strong product in a small space.",
  },
  {
    image: "/en-partner/kit-da-6.jpg",
    alt: "Tiberino 6-Recipe Display Starter Kit: floor display and six recipes",
    tag: "The range at a glance",
    title: "6-Recipe Display Starter Kit",
    text: [
      "A floor display with six selected recipes, from Amatriciana to lemon risotto. ",
      { tbd: "quantità per ricetta" },
    ],
    forWhom: "For shops that want to present Tiberino as a range.",
  },
  {
    image: "/en-partner/confezioni-rosso.jpg",
    alt: "Tiberino packs of different recipes on a red background",
    tag: "Your own selection",
    title: "Open order",
    text: "Choose your recipes from the catalogue and order by the case of 10 packs.",
    forWhom: "For shops that already have an Italian food section.",
  },
];

const practical = [
  {
    title: "Delivery",
    text: [{ tbd: "paesi serviti, tempi di consegna, costi o soglia di porto franco" }],
  },
  {
    title: "Labels and instructions",
    text: [{ tbd: "lingue presenti sulla confezione, conformità per i mercati extra UE" }],
  },
  {
    title: "Prices and invoicing",
    text: [
      "A partner-only price list, with all prices excluding VAT. ",
      { tbd: "valute, modalità di pagamento" },
    ],
  },
  {
    title: "Support",
    text: "A team that replies in English, French, German and Italian, Monday to Friday.",
  },
];

const joinSteps = [
  {
    title: "Apply for access",
    text: [
      "Fill in the form with your business details. ",
      { tbd: "dati richiesti, tempo di compilazione" },
    ],
  },
  {
    title: "Get approved",
    text: [
      "Our B2B team reviews your application and replies ",
      { tbd: "entro quanti giorni lavorativi" },
    ],
  },
  {
    title: "Log in and order",
    text: "Sign in with your email, browse the catalogue with partner prices and order online.",
  },
];

const policies = [
  ["Refund Policy", "https://tiberino.com/policies/refund-policy"],
  ["Privacy Policy", "https://tiberino.com/policies/privacy-policy"],
  ["Terms of Service", "https://tiberino.com/policies/terms-of-service"],
  ["Shipping Policy", "https://tiberino.com/policies/shipping-policy"],
  ["Contact Information", "https://tiberino.com/policies/contact-information"],
  ["Legal Notice", "https://tiberino.com/policies/legal-notice"],
  ["Cookie Preferences", "https://tiberino.com/policies/#shopifyReshowConsentBanner"],
];

/* Un testo può essere una stringa o un elenco di parti, per i segnaposto azzurri. */
function Rich({ value }) {
  if (value == null) {
    return null;
  }

  const parts = Array.isArray(value) ? value : [value];

  return parts.map((part, index) =>
    typeof part === "string" ? (
      part
    ) : (
      <span className="tbd" key={index}>
        {part.tbd}
      </span>
    ),
  );
}

export default function RetailerPage({ fontClass = "" }) {
  return (
    <main className={`rt-page ${fontClass}`}>
      <header className="nav">
        <div className="wrap">
          <a className="logo" href="https://b2b.tiberino.com">
            <img src={logoUrl} alt="Tiberino" />
          </a>
          <nav className="nav-links">
            <a href={loginUrl}>Already a partner? Log in</a>
            <a className="btn red small" href={applyUrl}>
              Apply for access
            </a>
          </nav>
        </div>
      </header>

      {/* 1. HERO */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <span className="kicker">
              Tiberino 1888 · Made in Italy · For retailers and distributors
            </span>
            <h1>
              A true Italian dish. <em>Perfect every time, whoever cooks it.</em>
            </h1>
            <p className="lead">
              Every Tiberino pack holds the pasta or rice and all the ingredients for
              the recipe, already measured in Italy. Your customer pours, cooks and has
              an authentic Italian dish on the table in minutes, even the first time
              they cook Italian.
            </p>
            <div className="cta-row">
              <a className="btn" href={applyUrl}>
                Apply for trade access
              </a>
              <a className="link" href={loginUrl}>
                Already a partner? Log in
              </a>
            </div>
            <p className="micro">
              Our catalogue and prices are open to approved partners. We support you in
              English, French, German and Italian.
            </p>
          </div>
          <img
            className="hero-photo"
            src="/en-partner/tavola.jpg"
            alt="An open Tiberino gift box on a laid table, with freshly cooked plates of pesto linguine and tomato spaghetti"
            width="718"
            height="896"
          />
        </div>
      </section>

      {/* 2. KEY FACTS */}
      <section className="facts" aria-label="Tiberino at a glance">
        <div className="wrap">
          {facts.map((fact) => (
            <div className="fact" key={fact.label}>
              <b>
                <Rich value={fact.value} />
              </b>
              <span>{fact.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. THE PROMISE */}
      <section className="promise">
        <div className="wrap">
          <img
            src="/en-partner/piatto.jpg"
            alt="Spaghetti all’Assassina served on a yellow speckled plate"
            width="640"
            height="640"
          />
          <div>
            <blockquote>
              First-timer or chef at the stove,{" "}
              <em>the dish turns out the same.</em>
            </blockquote>
            <p>
              We have already set the proportions, the ingredients and the timings, here
              in Italy. All the cook has to do is follow the instructions on the pack.
            </p>
          </div>
        </div>
      </section>

      {/* 4. COMPARISON */}
      <section className="white">
        <div className="wrap">
          <div className="head">
            <span className="kicker">What you offer your customer</span>
            <h2>People who love Italian food want to cook it at home</h2>
            <p>
              Outside Italy, cooking an Italian dish properly takes hard-to-find
              ingredients, the right proportions and some know-how. Tiberino puts all of
              that in the pack.
            </p>
          </div>
          <div className="vs">
            <div className="vs-scroll">
              <table>
                <thead>
                  <tr>
                    <th />
                    {comparison.columns.map((column) => (
                      <th key={column}>{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.rows.map(([label, ...cells]) => (
                    <tr key={label}>
                      <th>{label}</th>
                      {cells.map((cell) => (
                        <td key={cell}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section>
        <div className="wrap">
          <div className="grid2">
            <figure>
              <img
                src="/en-partner/sei-ricette.jpg"
                alt="Six Tiberino packs with a clear window showing the pasta and ingredients"
                width="718"
                height="718"
              />
              <figcaption>
                The window on the pack shows the pasta and the real ingredients of each
                recipe.
              </figcaption>
            </figure>
            <div className="stack">
              <span className="kicker">How it works</span>
              <h2>Three steps, one Italian recipe</h2>
              <p>
                Your customer opens the pack and finds everything they need, in the right
                quantities for two. Three steps later there is a dish on the table that
                any Italian would recognise.
              </p>
              <div className="vcg">
                {steps3.map((step) => (
                  <div key={step.title}>
                    <b>{step.title}</b>
                    <span>{step.text}</span>
                  </div>
                ))}
              </div>
              <div className="chips">
                <span className="chip">Made in Italy</span>
                <span className="chip">100% natural</span>
                <span className="chip">Vegan Gourmand range</span>
                <span className="chip">
                  Shelf life{" "}
                  <span className="tbd" style={{ marginLeft: 6 }}>
                    mesi
                  </span>
                </span>
              </div>
              <p>
                <span className="tbd">
                  Da precisare: cosa aggiunge il cliente (acqua, olio) e se serve una sola
                  padella per tutte le ricette
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY IT WORKS FOR THE SHOP */}
      <section className="why">
        <div className="wrap">
          <div className="head">
            <span className="kicker">Why it works for your shop</span>
            <h2>Sell a result, with a single product</h2>
          </div>
          <div className="grid2" style={{ alignItems: "start" }}>
            <div>
              {reasons.map((reason, index) => (
                <div className="reason" key={reason.title}>
                  <span className="n">{index + 1}</span>
                  <div>
                    <h3>{reason.title}</h3>
                    <p>
                      {reason.text}
                      {reason.quote ? <q>{reason.quote}</q> : null}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <figure>
              <img
                src="/en-partner/negozio-espositore.jpg"
                alt="A shopkeeper showing a Tiberino pack to a customer next to the red floor display"
                width="718"
                height="718"
              />
              <figcaption>
                The floor display brings the whole range together in one spot in your
                shop.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 7. THE RANGE */}
      <section>
        <div className="wrap">
          <div className="head">
            <span className="kicker">The range</span>
            <h2>A tour of Italy, town by town</h2>
            <p>
              Every recipe comes from a place. For your customer it is an easy way to
              choose. For you it is a story ready to tell.
            </p>
          </div>
          <div className="regions">
            {regions.map((region) => (
              <div className="region" key={region.dish}>
                <small>{region.place}</small>
                <h3>{region.dish}</h3>
                <span>{region.note}</span>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 18, color: "var(--muted)" }}>
            The catalogue also includes taralli from Puglia, extra virgin olive oil,
            flavoured oils and gift boxes.
          </p>
        </div>
      </section>

      {/* 8. HOW TO START */}
      <section className="white">
        <div className="wrap">
          <div className="head">
            <span className="kicker">Choose how to start</span>
            <h2>Three ways to bring Tiberino into your shop</h2>
            <p>
              You will find prices and terms in the trade area, once your account is
              approved.
            </p>
          </div>
          <div className="grid3">
            {entries.map((entry) => (
              <div className="entry" key={entry.title}>
                <img src={entry.image} alt={entry.alt} width="718" height="718" />
                <div className="body">
                  <span className="tag">{entry.tag}</span>
                  <h3>{entry.title}</h3>
                  <p>
                    <Rich value={entry.text} />
                  </p>
                  <span className="for">{entry.forWhom}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PRACTICAL DETAILS */}
      <section>
        <div className="wrap">
          <div className="head">
            <span className="kicker">Working with us from your country</span>
            <h2>The practical details, up front</h2>
          </div>
          <div className="four">
            {practical.map((item) => (
              <div className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>
                  <Rich value={item.text} />
                </p>
              </div>
            ))}
          </div>
          <div className="card fork">
            <p>
              <strong>Want to distribute Tiberino across your whole country?</strong>{" "}
              Distributors follow a dedicated route, with an application and an
              introductory call.
            </p>
            <a className="btn red small" href={distributorUrl}>
              Go to the distributor page
            </a>
          </div>
        </div>
      </section>

      {/* 10. HOW TO JOIN */}
      <section className="white">
        <div className="wrap">
          <div className="head">
            <span className="kicker">How to become a partner</span>
            <h2>From application to first order in three steps</h2>
          </div>
          <div className="steps">
            {joinSteps.map((step) => (
              <div className="step" key={step.title}>
                <h3>{step.title}</h3>
                <p>
                  <Rich value={step.text} />
                </p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 38 }}>
            <a className="btn red" href={applyUrl}>
              Apply for trade access
            </a>
          </div>
        </div>
      </section>

      {/* 11. CLOSING */}
      <section className="final">
        <div className="wrap">
          <h2>Put foolproof Italian cooking on your shelves</h2>
          <p>
            Apply for trade access to see the catalogue and partner prices, then choose
            where to start.
          </p>
          <a className="btn" href={applyUrl}>
            Apply for trade access
          </a>
          <p className="micro">
            Prefer to talk first? Phone and WhatsApp +39 080 5046600 · info@tiberino.com
          </p>
          <span className="claim">Tiberino 1888 · Taste the Difference</span>
        </div>
      </section>

      <footer className="subfooter">
        <p>
          © 2026,{" "}
          <a href="https://tiberino.com/" target="_blank" rel="noreferrer">
            TIBERINO 1888
          </a>{" "}
          Powered by SudAlimenta Srl
        </p>
        <nav aria-label="Tiberino policies">
          {policies.map(([label, href]) => (
            <a key={href} href={href} target="_blank" rel="noreferrer">
              {label}
            </a>
          ))}
        </nav>
      </footer>
    </main>
  );
}
