# Care Clinic Information System

A lightweight clinic information system prototype built with plain HTML, CSS, and JavaScript. It has no external library or build step.

## Project files

- `index.html` — page structure and forms.
- `styles.css` — layout, colors, tables, dialogs, and responsive styles.
- `script.js` — dashboard rendering, patient and visit management, billing calculations, and browser storage.

## Modules

- **Dashboard** — patient totals, visit totals, billed amounts, balances, department distribution, and payment status.
- **Patient Records** — register and search patient profiles.
- **Visit Records & Billing** — record clinic visits, calculate fees and balances, and add payments.

## Local data storage

Patient records, visit records, and payments are saved automatically in the browser's `localStorage` when a record is added or updated. They remain after a page refresh or when the site is reopened in the same browser profile and at the same site address.

Storage is local to that browser profile and site address. It is **not shared** with other staff, browsers, or devices. Clearing the browser's site data can permanently remove these records. Changing the site address (for example, moving between a GitHub Pages URL and a different hosting domain) also uses a separate storage area.

## Run locally

Open `index.html` in a browser, or serve the repository as a static website. No package installation or build command is required.

## Deploy on Vercel

Import this GitHub repository into Vercel and use the default settings for a static site. The root directory is the repository root; no build command or output directory is needed. Pushes to the configured production branch can trigger automatic deployments.

## Important limitations

This is a frontend prototype, not a production clinic system. It has no login, role-based access, server database, encryption layer, automatic backup, or multi-user synchronization. Browser `localStorage` is not appropriate for real patient or medical records. Use fictional test data only until a secure backend and proper privacy/security controls are implemented.
