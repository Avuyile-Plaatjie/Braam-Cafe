# Braam Café — Accessible Small-Business Website

**Project:** Accessible Small-Business Website  
**Business concept:** Fictional neighbourhood café concept in Braamfontein, Johannesburg  
**Technology:** HTML5, CSS3 and vanilla JavaScript  
**Release candidate:** v1.0.0

## Project purpose

A responsive, accessible four-page website concept that helps visitors discover the café, review its menu, learn about the business concept and find contact information.

## Pages
- `index.html` — Home page, featured content and Braamfontein weather API feature.
- `services.html` — Menu and service information.
- `about.html` — Café story and concept.
- `contact.html` — Contact details and validated enquiry form.

## Technology and features
- Semantic HTML and responsive CSS.
- Vanilla JavaScript for interactive behaviour.
- Reusable contact form validation functions in `js/validation.js`.
- Open-Meteo current weather API using `fetch()` in `js/api.js`.
- Loading, success, error and retry states for the weather feature.
- Four low-fidelity PNG wireframes in `docs/wireframes/`.
- UX persona and WCAG-informed checklist in `docs/ux.md`.

## Run locally
1. Open this folder in Visual Studio Code.
2. Open `index.html` in a browser, or use the Live Server extension.
3. An internet connection is required for the live weather data and Google Fonts.

## Run the automated validation tests
1. Install Node.js if it is not already installed.
2. Open a terminal in the project folder.
3. Run `npm install`.
4. Run `npm test`.

## Deployment
Deploy this repository from GitHub using Netlify or GitHub Pages. For a plain HTML/CSS/JavaScript site, no build command is required and the publish directory is the repository root (`.`).

**Live website URL:** Add the confirmed Netlify or GitHub Pages URL here after deployment. Do not use a placeholder or an unverified URL.

## Project documentation
- `docs/ux.md` — persona, journey, wireframe references and accessibility checklist.
- `docs/content-guide.md` — content guidance.
- `docs/test-log.md` — manual and automated test record.
- `RELEASE_NOTES.md` — release history.

## Important content note

Braam Café is a fictional project concept. The address, opening hours and email shown on the website are illustrative details supplied for the project and must be confirmed before any real-world publication. The enquiry form validates entries in the browser but does not send or store messages.
