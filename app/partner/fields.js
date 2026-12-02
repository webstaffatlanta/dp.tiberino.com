/**
 * Struttura del modulo candidatura distributori.
 * Le etichette e le opzioni tradotte vivono in ./content.js, qui restano
 * solo id, tipo e regole di validazione, condivisi tra pagina e API.
 */

export const formSections = [
  {
    id: "chi-sei",
    number: 1,
    fields: [
      { id: "ragione", type: "text", required: true, autoComplete: "organization" },
      { id: "piva", type: "text", required: true },
      { id: "paeseSede", type: "text", required: true, autoComplete: "country-name" },
      { id: "citta", type: "text", required: true },
      { id: "sito", type: "url", placeholder: "https://" },
      { id: "anno", type: "number", min: 1800, max: 2026 },
      { id: "referente", type: "text", required: true, autoComplete: "name" },
      { id: "email", type: "email", required: true, autoComplete: "email" },
      { id: "telefono", type: "tel", required: true, autoComplete: "tel" },
      { id: "lingua", type: "select", required: true, plain: true },
    ],
  },
  {
    id: "cosa-fai",
    number: 2,
    fields: [
      { id: "tipoAttivita", type: "checkboxes", required: true, full: true },
      { id: "anni", type: "number", required: true, min: 0, max: 200 },
      { id: "team", type: "number", min: 0, max: 100000 },
      { id: "marchi", type: "textarea", required: true, full: true, hint: true },
      { id: "magazzino", type: "select", plain: true },
      { id: "fatturato", type: "select", hint: true },
    ],
  },
  {
    id: "a-chi-vendi",
    number: 3,
    fields: [
      { id: "clienti", type: "checkboxes", required: true, full: true },
      { id: "nClienti", type: "number", required: true, min: 0, max: 1000000 },
      { id: "topClienti", type: "text" },
    ],
  },
  {
    id: "come-vendi",
    number: 4,
    fields: [
      { id: "territorio", type: "text", required: true },
      { id: "copertura", type: "text" },
      { id: "canali", type: "checkboxes", required: true, full: true },
      { id: "urlEcom", type: "url", full: true, placeholder: "https://" },
    ],
  },
  {
    id: "prezzi",
    number: 5,
    fields: [
      { id: "fascia", type: "select", required: true },
      { id: "ricarico", type: "text", placeholder: "%" },
      { id: "prezzoPubblico", type: "text", required: true, placeholder: true },
      { id: "prezzoRivenditori", type: "text", placeholder: true },
    ],
  },
  {
    id: "piano",
    number: 6,
    fields: [
      { id: "piano", type: "textarea", required: true, full: true },
      { id: "volumi", type: "text" },
      { id: "esclusiva", type: "select", hint: true, plain: true },
    ],
  },
];

export const allFields = formSections.flatMap((section) => section.fields);

export const fieldTypes = Object.fromEntries(
  allFields.map((field) => [field.id, field.type]),
);

export const requiredFields = allFields
  .filter((field) => field.required)
  .map((field) => field.id);

export const checkboxGroups = allFields
  .filter((field) => field.type === "checkboxes")
  .map((field) => field.id);

/** Ordine dei campi nella mail di notifica. */
export const fieldOrder = allFields.map((field) => field.id);
