# Release Notes

## v0.1.0 — 3 December 2026
- Established the Braam Café concept and four-page information architecture.
- Added initial HTML page structures and shared responsive stylesheet.
- Added project planning, content and UX documentation.

## v1.0.0 — Submission candidate, 10 December 2026

### Added
- Added a Braamfontein current-weather feature using the Open-Meteo public API and JavaScript `fetch()`.
- Added loading, success, error and retry states to the API feature.
- Added a reusable weather-code description helper.
- Added reusable contact form validation and accessible field-level feedback.
- Added six Jest unit tests for the validation helper functions.
- Added four low-fidelity PNG wireframes and updated the UX/WCAG checklist.

### Verification still required before final release
- Run `npm install` and `npm test`; record the actual result.
- Test the four pages at mobile, tablet and desktop widths.
- Test keyboard navigation and form error announcements.
- Run Lighthouse and record the actual accessibility score.
- Deploy from GitHub to Netlify or GitHub Pages and insert the confirmed live URL in `README.md`.

### Known limitations
- The contact form validates data in the browser but does not send or store enquiries.
- Braam Café and the business details displayed on the site are fictional/illustrative project content.
- The weather feature requires an internet connection and depends on the availability of the Open-Meteo service.
