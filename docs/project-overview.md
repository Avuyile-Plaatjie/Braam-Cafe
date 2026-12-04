# Project Overview and Requirements

## 1. Project identity
**Name:** Braam Café  
**Business type:** Café / food and beverage  
**Proposed location:** Braamfontein, Johannesburg, South Africa  
**Project type:** Individual accessible small-business website

Braam Café is a fictional café concept used for this project. Unless a real business owner has approved the content, names, menu, prices, opening hours, telephone number and address must be treated as illustrative rather than factual.

## 2. Problem statement
A small local café needs a clear online presence where potential customers can quickly find information about its offering, business story, location and ways to make contact. The site should be usable on mobile phones and desktop computers, and should consider visitors who use keyboards or assistive technologies.

## 3. Project aim
Design, build and deploy a responsive four-page website using HTML, CSS and JavaScript, with accessible content and interactions.

## 4. Objectives
- Present the café and its main offering clearly.
- Organise information into Home, Services, About and Contact pages.
- Support viewport widths from 360px to desktop.
- Provide a contact form with client-side JavaScript validation.
- Integrate one public API feature using `fetch()`, including loading and error states.
- Aim for a Lighthouse accessibility score of 90 or higher and document actual test results.
- Provide a content guide so an owner can update site information.

## 5. Scope
### In scope
Four-page responsive website; navigation; menu/service information; about content; contact form; one public API feature; accessibility checks; testing; deployment; content guide.

### Out of scope
Online payments, customer accounts, online ordering, database-backed bookings and a production email service unless separately approved.

## 6. Intended users
Students, nearby workers, residents and visitors in Braamfontein who want to check the café's offering and practical information before visiting.

## 7. Functional requirements
| ID | Requirement | Planned evidence |
|---|---|---|
| FR-01 | Users can navigate between all four pages | Working navigation |
| FR-02 | Home page introduces the café | `index.html` |
| FR-03 | Services page presents offerings | `services.html` |
| FR-04 | About page explains the business concept | `about.html` |
| FR-05 | Contact page displays contact information and a form | `contact.html` |
| FR-06 | Form validates required fields and email format | `js/validation.js` |
| FR-07 | API feature retrieves public data with loading and error states | `js/api.js` |
| FR-08 | Layout adapts from 360px to desktop | Responsive CSS and test log |

## 8. Non-functional requirements
- Semantic HTML and logical heading order.
- Keyboard-accessible navigation and form controls.
- Visible keyboard focus.
- Sufficient text/background contrast.
- Descriptive page titles and meta descriptions.
- Alternative text for informative images; empty alt text for decorative images.
- Clear feedback when form validation fails.
- No horizontal overflow at 360px viewport width.

## 9. Assumptions and risks
- The café is a fictional project concept unless a real client is confirmed.
- Contact details, address, prices and opening hours must be verified before publication.
- The API feature depends on network access and the selected public API remaining available.
- A client-side form does not send messages unless connected to a backend or form service.
