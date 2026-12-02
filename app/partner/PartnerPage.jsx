"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import { checkboxGroups, formSections } from "./fields";
import "./partner.css";

const logoUrl =
  "https://labs.atlantasrl.com/tiberino/wp-content/uploads/2026/04/tiberino_logo_1_2025-copia.webp";
const heroImage =
  "https://labs.atlantasrl.com/tiberino/wp-content/uploads/2026/07/TIBERINO-ORIZZONTALE-copia-copia.png";
const offerImage =
  "https://labs.atlantasrl.com/tiberino/wp-content/uploads/2026/07/TIBERINO-ORIZZONTALE-copia-copia-copia.png";

/* Icone della bozza, stesso tracciato. */
const iconPaths = {
  building: ["M4 21V5l8-2v18M12 9l8 2v10M3 21h18M7 9h2M7 13h2M7 17h2M15 14h2M15 18h2"],
  bars: ["M4 20V10M10 20V4M16 20v-7M21 20H3"],
  chat: ["M4 5h16v11H9l-5 4z", "M8 9h8M8 12h5"],
  plate: null,
  box: ["M3 8l9-4 9 4v9l-9 4-9-4z", "M3 8l9 4 9-4M12 12v9"],
  display: ["M6 21V7l3-4h9v18z", "M6 11h12M6 16h12"],
  people: null,
  globe: null,
};

function Icon({ name }) {
  if (name === "people") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 2 6 5.5" />
      </svg>
    );
  }

  if (name === "plate") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="13" r="8" />
        <circle cx="12" cy="13" r="4" />
        <path d="M12 2v3" />
      </svg>
    );
  }

  if (name === "globe") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {iconPaths[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/* Un testo può essere una stringa o un elenco di parti: vedi content.js. */
function Rich({ value }) {
  if (value == null) {
    return null;
  }

  const parts = Array.isArray(value) ? value : [value];

  return parts.map((part, index) => {
    if (typeof part === "string") {
      return <Fragment key={index}>{part}</Fragment>;
    }

    if (part.req) {
      return (
        <span className="req" key={index}>
          *
        </span>
      );
    }

    return (
      <span className="tbd" key={index}>
        {part.tbd}
      </span>
    );
  });
}

export default function PartnerPage({ content, fontClass = "" }) {
  const turnstileRef = useRef(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [submitState, setSubmitState] = useState({ status: "idle", message: "" });

  const { form: copy } = content;

  /* Il layout radice dichiara lang="it": qui allineiamo la lingua del documento. */
  useEffect(() => {
    document.documentElement.lang = content.htmlLang;
  }, [content.htmlLang]);

  function renderField(field) {
    const label = copy.labels[field.id];
    const hint = field.hint ? copy.hints[field.id] : null;
    const note = copy.notes[field.id];
    const placeholder =
      field.placeholder === true
        ? copy.placeholders[field.id]
        : field.placeholder || undefined;

    if (field.type === "checkboxes") {
      return (
        <fieldset className="f full" key={field.id}>
          <legend className="lab">
            {label} {field.required ? <span className="req">*</span> : null}
          </legend>
          <div className="checks">
            {copy.options[field.id].map((option) => (
              <label key={option}>
                <input type="checkbox" name={field.id} value={option} />
                {option}
              </label>
            ))}
          </div>
        </fieldset>
      );
    }

    return (
      <div className={`f${field.full ? " full" : ""}`} key={field.id}>
        <label htmlFor={field.id}>
          {label} {field.required ? <span className="req">*</span> : null}
          {hint ? <span className="hint"> {hint}</span> : null}
        </label>

        {field.type === "textarea" ? (
          <textarea id={field.id} name={field.id} required={Boolean(field.required)} />
        ) : field.type === "select" ? (
          <select id={field.id} name={field.id} required={Boolean(field.required)}>
            {field.plain ? null : <option value="">{copy.selectPlaceholder}</option>}
            {copy.options[field.id].map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={field.id}
            name={field.id}
            type={field.type}
            required={Boolean(field.required)}
            placeholder={placeholder}
            autoComplete={field.autoComplete}
            min={field.min}
            max={field.max}
          />
        )}

        {note ? (
          <span className="hint">
            <Rich value={note} />
          </span>
        ) : null}
      </div>
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);

    const payload = {};

    for (const [key, value] of formData.entries()) {
      if (checkboxGroups.includes(key)) {
        continue;
      }
      payload[key] = typeof value === "string" ? value.trim() : value;
    }

    for (const group of checkboxGroups) {
      payload[group] = formData.getAll(group);
    }

    payload.consenso = formData.get("consenso") === "on";

    const missingGroup = formSections
      .flatMap((section) => section.fields)
      .find(
        (field) =>
          field.type === "checkboxes" &&
          field.required &&
          payload[field.id].length === 0,
      );

    if (missingGroup) {
      setSubmitState({ status: "error", message: copy.messages.missing });
      formElement.querySelector(`input[name="${missingGroup.id}"]`)?.focus();
      return;
    }

    if (!turnstileToken) {
      setSubmitState({ status: "error", message: copy.messages.captcha });
      return;
    }

    setSubmitState({ status: "loading", message: copy.messages.loading });

    try {
      const response = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          locale: content.locale,
          turnstileToken,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || copy.messages.generic);
      }

      formElement.reset();
      setSubmitState({ status: "success", message: copy.messages.success });
    } catch (error) {
      setSubmitState({
        status: "error",
        message: error.message || copy.messages.generic,
      });
    } finally {
      setTurnstileToken("");
      turnstileRef.current?.reset();
    }
  }

  return (
    <main className={`pt-page ${fontClass}`}>
      <header className="nav">
        <div className="wrap">
          <a className="logo" href={content.links.b2b}>
            <img src={logoUrl} alt="Tiberino" />
          </a>
          <nav className="nav-links">
            <a href={content.links.resellers}>{content.header.resellers}</a>
            <a className="lang" href={content.alternate.href}>
              {content.alternate.label}
            </a>
            <a className="btn red small" href="#candidatura">
              {content.header.apply}
            </a>
          </nav>
        </div>
      </header>

      {/* 1. APERTURA */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-text">
            <span className="kicker">{content.hero.kicker}</span>
            <h1>
              {content.hero.title} <em>{content.hero.titleEm}</em>
            </h1>
            <p className="lead">{content.hero.lead}</p>
            <div className="cta-row">
              <a className="btn" href="#candidatura">
                {content.hero.cta}
              </a>
            </div>
            <p className="micro">{content.hero.micro}</p>
          </div>
          <img className="hero-img" src={heroImage} alt={content.hero.imageAlt} />
        </div>
      </section>

      <div className="path" aria-label={content.path.label}>
        <div className="wrap">
          {content.path.steps.map((step, index) => (
            <div key={step}>
              <b>{index + 1}</b>
              <span>{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. CHI CERCHIAMO */}
      <section className="white">
        <div className="wrap">
          <div className="head">
            <span className="kicker">{content.who.kicker}</span>
            <h2>{content.who.title}</h2>
            <p>{content.who.intro}</p>
          </div>
          <div className="grid4">
            {content.who.cards.map((card) => (
              <div className="card c" key={card.title}>
                <span className="ico">
                  <Icon name={card.icon} />
                </span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            ))}
          </div>
          <div className="fork">
            <p>
              <strong>{content.who.fork.strong}</strong> {content.who.fork.text}
            </p>
            <a className="btn red small" href={content.links.resellers}>
              {content.who.fork.cta}
            </a>
          </div>
        </div>
      </section>

      {/* 3. IL PERCORSO */}
      <section>
        <div className="wrap">
          <div className="head">
            <span className="kicker">{content.steps.kicker}</span>
            <h2>{content.steps.title}</h2>
          </div>
          <div className="steps">
            {content.steps.items.map((item) => (
              <div className="step" key={item.title}>
                <h3>{item.title}</h3>
                <p>
                  <Rich value={item.text} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COSA TI CHIEDIAMO */}
      <section className="ask">
        <div className="wrap">
          <div className="head">
            <span className="kicker">{content.ask.kicker}</span>
            <h2>{content.ask.title}</h2>
            <p>{content.ask.intro}</p>
          </div>
          <div className="six">
            {content.ask.items.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ESCLUSIVA */}
      <section className="white">
        <div className="wrap">
          <div className="excl">
            <div className="stack">
              <span className="kicker">{content.exclusive.kicker}</span>
              <h2>{content.exclusive.title}</h2>
              <p>{content.exclusive.intro}</p>
            </div>
            <div>
              {content.exclusive.conditions.map((condition, index) => (
                <div className="cond" key={condition.title}>
                  <span className="n">{index + 1}</span>
                  <div>
                    <h3>{condition.title}</h3>
                    <p>
                      <Rich value={condition.text} />
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. COSA TROVI IN TIBERINO */}
      <section>
        <div className="wrap">
          <div className="grid2" style={{ alignItems: "center" }}>
            <div className="stack">
              <span className="kicker">{content.offer.kicker}</span>
              <h2>{content.offer.title}</h2>
              <div>
                {content.offer.items.map((item) => (
                  <div className="offer" key={item.title}>
                    <span className="ico y">
                      <Icon name={item.icon} />
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>
                        <Rich value={item.text} />
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <figure>
              <img src={offerImage} alt={content.offer.imageAlt} />
              <figcaption>{content.offer.caption}</figcaption>
            </figure>
          </div>
          <p style={{ marginTop: 30 }}>
            <Rich value={content.offer.pending} />
          </p>
        </div>
      </section>

      {/* 7. MODULO */}
      <section className="white" id="candidatura">
        <div className="wrap">
          <div className="head">
            <span className="kicker">{copy.kicker}</span>
            <h2>{copy.title}</h2>
            <p>
              <Rich value={copy.intro} />
            </p>
          </div>

          <form className="formwrap" onSubmit={handleSubmit}>
            {formSections.map((section) => (
              <fieldset key={section.id}>
                <legend>
                  <b>{section.number}</b> {copy.sectionTitles[section.id]}
                </legend>
                <div className="fields">{section.fields.map(renderField)}</div>
              </fieldset>
            ))}

            <div className="send">
              <label className="consent" htmlFor="consenso">
                <input id="consenso" name="consenso" type="checkbox" required />
                <span>
                  {copy.consent.before}
                  <a href={content.links.privacy} target="_blank" rel="noreferrer">
                    {copy.consent.privacy}
                  </a>
                  {copy.consent.after} <span className="req">*</span>
                </span>
              </label>

              <Turnstile
                ref={turnstileRef}
                siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
                onSuccess={setTurnstileToken}
                onExpire={() => setTurnstileToken("")}
                onError={() => setTurnstileToken("")}
                options={{ appearance: "always", theme: "light" }}
              />

              <button
                className="btn red"
                type="submit"
                disabled={submitState.status === "loading"}
              >
                {submitState.status === "loading" ? copy.sending : copy.submit}
              </button>

              {submitState.message ? (
                <div className={`esito ${submitState.status}`} role="status">
                  {submitState.message}
                </div>
              ) : null}
            </div>
          </form>
        </div>
      </section>

      {/* 8. DOMANDE */}
      <section>
        <div className="wrap">
          <div className="head">
            <span className="kicker">{content.faq.kicker}</span>
            <h2>{content.faq.title}</h2>
          </div>
          <dl className="qa">
            {content.faq.items.map((item) => (
              <div key={item.q}>
                <dt>{item.q}</dt>
                <dd>
                  <Rich value={item.a} />
                </dd>
              </div>
            ))}
          </dl>
          <div style={{ marginTop: 36 }}>
            <a className="btn red" href="#candidatura">
              {content.faq.cta}
            </a>
          </div>
        </div>
      </section>

      <footer className="subfooter">
        <p>
          © 2026,{" "}
          <a href="https://tiberino.com/" target="_blank" rel="noreferrer">
            {content.footer.copyright}
          </a>{" "}
          {content.footer.poweredBy}
        </p>
        <nav aria-label={content.footer.navLabel}>
          {content.footer.policies.map(([label, href]) => (
            <a key={href} href={href} target="_blank" rel="noreferrer">
              {label}
            </a>
          ))}
        </nav>
      </footer>
    </main>
  );
}
