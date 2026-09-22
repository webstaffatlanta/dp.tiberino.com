import nodemailer from "nodemailer";

const recipient =
  process.env.CONTACT_TO || "tiberino@atlantasrl.com";

function getField(body, key) {
  const value = body[key];
  return typeof value === "string" ? value.trim() : "";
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

    /*
     * Controllo opzionale ma consigliato.
     * In produzione aggiungi:
     * TURNSTILE_HOSTNAME=dominio-del-form.it
     */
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
    return Response.json(
      { message: "Richiesta non valida." },
      { status: 400 },
    );
  }

  const missingConfig = requireConfig();

  if (missingConfig.length) {
    console.error("Missing configuration:", missingConfig);

    return Response.json(
      { message: "Il servizio non è momentaneamente disponibile." },
      { status: 500 },
    );
  }

  const fields = {
    nome: getField(body, "nome"),
    attivita: getField(body, "attivita"),
    email: getField(body, "email"),
    telefono: getField(body, "telefono"),
    tipo: getField(body, "tipo"),
    citta: getField(body, "citta"),
    interesse: getField(body, "interesse"),
    inserimento: getField(body, "inserimento"),
    degustazioni: getField(body, "degustazioni"),
  };

  const missingFields = Object.entries(fields)
    .filter(([, value]) => !value)
    .map(([key]) => key);

  if (missingFields.length) {
    return Response.json(
      { message: "Compila tutti i campi obbligatori prima di inviare." },
      { status: 400 },
    );
  }

  if (body.consenso !== true) {
    return Response.json(
      { message: "È necessario accettare l’informativa sulla privacy." },
      { status: 400 },
    );
  }

  const turnstileToken = getField(body, "turnstileToken");
  const turnstileVerified = await verifyTurnstile(turnstileToken);

  if (!turnstileVerified) {
    return Response.json(
      {
        message:
          "Verifica di sicurezza non riuscita. Aggiorna la pagina e riprova.",
      },
      { status: 400 },
    );
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure:
      process.env.SMTP_SECURE === "true" ||
      process.env.SMTP_PORT === "465",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const rows = [
    ["Nome e cognome", fields.nome],
    ["Nome attività", fields.attivita],
    ["Email", fields.email],
    ["Telefono", fields.telefono],
    ["Tipo di attività", fields.tipo],
    ["Città attività", fields.citta],
    ["Perché è interessato a Tiberino", fields.interesse],
    ["Come pensa di inserirlo nel negozio", fields.inserimento],
    ["Ha già fatto degustazioni in negozio", fields.degustazioni],
  ];

  const text = [
    "Un nuovo utente B2B ha richiesto la Valutazione Tiberino.",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
  ].join("\n");

  const htmlRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <th
            align="left"
            style="padding:8px;border-bottom:1px solid #eee"
          >
            ${escapeHtml(label)}
          </th>
          <td
            style="padding:8px;border-bottom:1px solid #eee"
          >
            ${escapeHtml(value)}
          </td>
        </tr>
      `,
    )
    .join("");

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: recipient,
      replyTo: fields.email,
      subject: "Richiesta valutazione Tiberino",
      text,
      html: `
        <div style="font-family:Arial,sans-serif;font-size:14px">
          <p>
            Un nuovo utente B2B ha richiesto la Valutazione Tiberino.
          </p>

          <table
            cellspacing="0"
            cellpadding="0"
            style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px"
          >
            ${htmlRows}
          </table>
        </div>
      `,
    });
  } catch (error) {
    console.error("Contact email error:", error);

    return Response.json(
      {
        message:
          "Non è stato possibile inviare la richiesta. Riprova più tardi.",
      },
      { status: 502 },
    );
  }

  return Response.json({
    message: "Richiesta inviata correttamente.",
  });
}