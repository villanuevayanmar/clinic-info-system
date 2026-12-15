# Care Clinic Website

Responsive five-page static website for the CC 111 Clinic Information System project. Built with HTML, external CSS, and vanilla JavaScript.

## Five required pages
- `index.html` — Home page and links to all information pages.
- `about.html` — Clinic background, mission, and vision.
- `services.html` — Service descriptions, sample-fee table, and SVG illustrations.
- `hours.html` — Weekly schedule table and external Google Maps hyperlink.
- `contact.html` — Sample contact details and validated sample contact form.

All five pages share `styles.css` and `site.js`. Mobile navigation collapses on small screens and closes after a page is selected. Local SVG images are in `assets/`.

## Other files
- `system.html` and `script.js` — Separate local management-system demonstration retained for classroom demonstration; it is not one of the five informational pages.

## Limitations and safe use
This is an academic demonstration, not a production medical service. Clinic address, phone, email, fees, and hours are sample content and must be verified before real-world use. The contact form validates in the browser only; it does not transmit or store messages. The management demo stores records in the current browser's localStorage and has no authentication, server database, encryption, backup, or multi-user synchronization. Do not enter real patient or medical information.

## Run
Open `index.html` through any static web server or deploy the repository as a static website. No package installation or build step is required.
