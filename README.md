# Care Clinic Website

A CC 111 academic project website built with plain HTML, CSS, and JavaScript. The public website follows the original **Care Clinic — Community Healthcare** proposal as a responsive, one-page informational website.

## Five website sections

- `#home` — Welcome message, clinic name, banner illustration, and main links.
- `#about` — Clinic background, mission, vision, and sample clinic hours.
- `#services` — Table of sample clinic services and illustrative fees.
- `#doctors` — Fictional sample doctor profiles, fields, and schedules.
- `#contact` — Sample address, phone, email, Google Maps link, and client-side contact form.

The top navigation jumps to sections on the same page. The layout supports desktop and mobile screens.

## Files

- `index.html` — Complete one-page public website.
- `styles.css` — Shared styles for the public website and retained management demonstration.
- `site.js` — Mobile navigation, year display, and sample contact-form validation.
- `system.html` and `script.js` — Retained standalone local management-system demonstration; not part of the five-section public website proposal and not linked from its navigation.
- `assets/` — Local SVG illustrations.

## Contact form and data limitations

The contact form validates entries in the browser and displays a local confirmation. It does not transmit, email, or store messages.

The standalone management demonstration stores records in the current browser's `localStorage`. It is not shared across staff, browsers, devices, or site origins. Clearing site data can remove records.

## Academic and safety limitations

Clinic services, fees, hours, contact details, and doctor profiles are sample academic content. Doctor names and schedules are fictional. Confirm all real-world details before publication. Use fictional records only.

The management demonstration is not a production clinic system. It has no authentication, role-based access, server database, encryption, automatic backup, or multi-user synchronization. Do not enter real patient or medical information.

## Run

Open `index.html` through a static web server or deploy the repository as a static website. No package installation or build step is required.
