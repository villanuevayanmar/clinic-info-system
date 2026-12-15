# CTU Naga Medical Clinic Information System (CTU-NCMIS)

A CC 111 academic project website built with plain HTML, CSS, and JavaScript. The public-facing website title is **CTU Naga Medical Clinic — Clinic Information Portal**. It has no framework, external library, build command, or paid service requirement.

## Website pages

- `index.html` — Home
- `about.html` — About the clinic and project
- `services.html` — Sample departments and illustrative consultation fees
- `hours.html` — Sample operating schedule and location
- `contact.html` — Contact information and a client-side sample contact form
- `system.html` — Local management demonstration: patient records, visit records, and billing

## External assets and scripts

- `styles.css` — shared external stylesheet.
- `site.js` — mobile navigation and sample contact-form validation.
- `script.js` — management dashboard behavior and browser storage.
- `assets/` — local SVG illustrations.

## Local data storage

The management dashboard stores patient and visit records in the current browser's `localStorage`. Data remains after refresh in the same browser profile and on the same site origin. It is not shared across staff, browsers, devices, or different site origins. Clearing site data can remove it.

The contact form is a demonstration only. It validates entries in the browser and displays a local confirmation. It does not transmit, email, or store submitted messages.

## Run

Open `index.html` through a static web server or deploy the repository as a static website. No package installation or build step is required.

## Academic and safety limitations

The clinic services, prices, schedule, and contact details are sample academic content. Confirm all real-world details before publication. Use fictional records only.

The management page is a frontend demonstration, not a production clinic system. It has no authentication, role-based access, server database, encryption, automatic backup, or multi-user synchronization. Do not enter real patient or medical information.

The existing `careClinic_*` browser-storage keys are intentionally retained so previously saved demonstration records are not lost by the branding update.
