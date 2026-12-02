import nodemailer from "nodemailer";
import { checkboxGroups, formSections, requiredFields } from "../../partner/fields";
import { partnerContent } from "../../partner/content";

const recipient =
  process.env.PARTNER_TO || process.env.CONTACT_TO || "tiberino@atlantasrl.com";

const messages = {
  it: {
    invalid: "Richiesta non valida.",
    unavailable: "Il servizio non è momentaneamente disponibile.",
    missing: "Compila tutti i campi obbligatori prima di inviare.",
    consent: "È necessario accettare l’informativa sulla privacy.",
    captcha: "Verifica di sicurezza non riuscita. Aggiorna la pagina e riprova.",
    failed: "Non è stato possibile inviare la candidatura. Riprova più tardi.",
    success:
      "Candidatura inviata. Ti risponderemo all’indirizzo email che ci hai indicato.",
  },
  en: {
    invalid: "Invalid request.",
    unavailable: "The service is temporarily unavailable.",
    missing: "Please fill in all the required fields before sending.",
    consent: "You need to accept the privacy policy.",
    captcha: "Security check failed. Please refresh the page and try again.",
    failed: "We could not send your application. Please try again later.",
    success: "Application sent. We will reply to the email address you gave us.",
  },
};

function pickLocale(value) {
  return value === "en" ? "en" : "it";
}

function getField(body, key) {
  const value = body[key];
  return typeof value === "string" ? value.trim() : "";
}

function getList(body, key) {
  const value = body[key];

  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter((item) => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean);
}

function requireConfig() {
  const required = [
    "SMTP_HOST",
    "SMTP_PORT",
    "SMTP_USER",
    "SMTP_PASS",
    "SMTP_FROM",
    "TURNSTILE_SECRET_KEY",
  ];

  return required.filter((key) => !process.env[key]);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function verifyTurnstile(token) {
  if (!token) {
    return false;
  }

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret: process.env.TURNSTILE_SECRET_KEY,
          response: token,
        }),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return false;
    }

    const result = await response.json();

    if (!result.success) {
      console.error("Turnstile verification failed:", result["error-codes"]);
      return false;
    }

    if (
      process.env.TURNSTILE_HOSTNAME &&
      result.hostname !== process.env.TURNSTILE_HOSTNAME
    ) {
      console.error("Invalid Turnstile hostname:", result.hostname);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Turnstile verification error:", error);
    return false;
  }
}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json({ message: messages.it.invalid }, { status: 400 });
  }

  const locale = pickLocale(body?.locale);
  const copy = messages[locale];

  const missingConfig = requireConfig();

  if (missingConfig.length) {
    console.error("Missing configuration:", missingConfig);

    return Response.json({ message: copy.unavailable }, { status: 500 });
  }

  const values = {};

  for (const section of formSections) {
    for (const field of section.fields) {
      values[field.id] = checkboxGroups.includes(field.id)
        ? getList(body, field.id)
        : getField(body, field.id);
    }
  }

  const missingFields = requiredFields.filter((id) => {
    const value = values[id];
    return Array.isArray(value) ? value.length === 0 : !value;
  });

  if (missingFields.length) {
    return Response.json(
      { message: copy.missing, fields: missingFields },
      { status: 400 },
    );
  }

  if (body.consenso !== true) {
    return Response.json({ message: copy.consent }, { status: 400 });
  }

  const turnstileVerified = await verifyTurnstile(getField(body, "turnstileToken"));

  if (!turnstileVerified) {
    return Response.json({ message: copy.captcha }, { status: 400 });
  }

  /* Le etichette della mail restano in italiano: la legge il team Tiberino. */
  const labels = partnerContent.it.form.labels;
  const sectionTitles = partnerContent.it.form.sectionTitles;

  const blocks = formSections.map((section) => ({
    title: `${section.number}. ${sectionTitles[section.id]}`,
    rows: section.fields
      .map((field) => {
        const value = values[field.id];
        return [
          labels[field.id],
          Array.isArray(value) ? value.join(", ") : value,
        ];
      })
      .filter(([, value]) => value),
  }));

  const intro =
    locale === "en"
      ? "Nuova candidatura distributore (modulo in inglese)."
      : "Nuova candidatura distributore (modulo in italiano).";

  const text = [
    intro,
    "",
    ...blocks.flatMap((block) => [
      block.title,
      ...block.rows.map(([label, value]) => `  ${label}: ${value}`),
      "",
    ]),
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;font-size:14px;color:#111">
      <p>${escapeHtml(intro)}</p>
      ${blocks
        .map(
          (block) => `
            <h3 style="margin:22px 0 6px;font-size:14px;color:#922630">
              ${escapeHtml(block.title)}
            </h3>
            <table cellspacing="0" cellpadding="0" style="border-collapse:collapse;width:100%;max-width:640px;font-family:Arial,sans-serif;font-size:14px">
              ${block.rows
                .map(
                  ([label, value]) => `
                    <tr>
                      <th align="left" style="padding:8px;border-bottom:1px solid #eee;width:45%;vertical-align:top">
                        ${escapeHtml(label)}
                      </th>
                      <td style="padding:8px;border-bottom:1px solid #eee;vertical-align:top">
                        ${escapeHtml(value).replaceAll("\n", "<br>")}
                      </td>
                    </tr>
                  `,
                )
                .join("")}
            </table>
          `,
        )
        .join("")}
    </div>
  `;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === "true" || process.env.SMTP_PORT === "465",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: recipient,
      replyTo: values.email,
      subject: `Candidatura distributore - ${values.ragione} (${values.territorio})`,
      text,
      html,
    });
  } catch (error) {
    console.error("Partner email error:", error);

    return Response.json({ message: copy.failed }, { status: 502 });
  }

  return Response.json({ message: copy.success });
}
