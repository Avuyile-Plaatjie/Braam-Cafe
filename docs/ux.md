# UX Research and Accessibility Documentation

## 1. User persona

**Persona name:** Thando Mokoena (fictional persona)  
**Age range:** 21–25  
**Occupation:** University student  
**Context:** Studies and spends time around Braamfontein.

### Goals
- Find a café in the area with suitable food and drinks.
- Review the café's menu and understand its offerings.
- Find location, opening-hour and contact information.
- Use the website comfortably on a mobile phone.

### Needs
- A responsive layout and readable text.
- Clear navigation and page headings.
- Contact information that is easy to find.
- A form that explains errors and how to correct them.

### Frustrations
- Menus that are difficult to read on small screens.
- Missing or unclear contact information.
- Forms that show errors without explaining what to fix.
- Pages that are difficult to navigate using a keyboard.

### Design implications
- Keep navigation consistent across all four pages.
- Use clear headings, readable typography and sufficient contrast.
- Keep important information in predictable locations.
- Provide persistent form labels and understandable validation messages.
- Ensure the layout reflows on narrow screens.

## 2. User journey
1. Visitor opens the Home page and understands the café concept.
2. Visitor checks the local weather feature before visiting.
3. Visitor opens Menu to review the offerings.
4. Visitor opens Our Story to learn about the café concept.
5. Visitor opens Contact to find the proposed details or submit an enquiry.

## 3. Sitemap

```text
                         BRAAM CAFÉ
                             |
       ------------------------------------------------
       |                    |             |            |
      HOME                 MENU        OUR STORY     CONTACT
       |                    |             |            |
  Introduction          Offerings       Story       Contact details
  Featured items        Categories      Values      Enquiry form
  Weather API           Images                      Location details*
```
*Business details are illustrative project content and require confirmation before any real-world use.

## 4. Low-fidelity wireframes

Four low-fidelity PNG wireframes are supplied in `docs/wireframes/`:
- `01_Home_Wireframe.png`
- `02_Menu_Wireframe.png`
- `03_Our_Story_Wireframe.png`
- `04_Contact_Wireframe.png`

The wireframes show page structure, content hierarchy, navigation and the location of key interactions. They are planning artefacts and do not, by themselves, prove that accessibility or responsive checks have passed.

## 5. WCAG 2.2 AA-informed checklist and fixes

| Accessibility consideration | Fix included in the project | Verification to perform |
|---|---|---|
| Page language | Each page uses `lang="en"`. | Inspect each HTML opening tag. |
| Page titles | Each page has a descriptive title. | Check browser tabs on all pages. |
| Semantic structure | Header, navigation, main and footer landmarks are used. | Inspect the page structure. |
| Keyboard navigation | Native links, buttons and form controls are used. | Navigate using Tab and Shift+Tab. |
| Visible focus | Focus-visible outline is defined in the stylesheet. | Check every interactive control using keyboard only. |
| Skip navigation | A skip link targets the main content. | Press Tab immediately after page load and activate it. |
| Image alternatives | Informative images have descriptive alt text. | Inspect images and confirm the text matches the image. |
| Form labels | Every form field has a visible, associated label. | Activate labels and inspect associations. |
| Form errors | Reusable validation functions display field-level messages and set `aria-invalid`. | Submit empty and incorrectly completed forms. |
| Error announcements | Error text is connected through `aria-describedby`; form status uses a live region. | Test with keyboard and, if available, a screen reader. |
| Responsive reflow | CSS breakpoints adapt layouts for smaller screens. | Test at 360px, 768px and desktop widths. |
| Reduced motion | A `prefers-reduced-motion` rule is included. | Enable reduced motion in system settings. |
| Contrast | Existing text and component colours must be checked against WCAG contrast thresholds. | Use Lighthouse or a contrast checker; record actual findings. |

## 6. Fixes made during this phase
- Added an accessible weather component with a live status region, loading message, retry action and error message.
- Added a clear focus style for keyboard navigation and retained the skip link.
- Improved form validation by separating email checking, form validation, error display and form data collection into reusable functions.
- Connected field error messages to their form controls and focused the first invalid field after submission.
- Corrected the wireframe references to PNG and included the four supplied images in `docs/wireframes/`.

## 7. Review and evidence

The review-buddy details and approval fields must be completed by the actual reviewer. Do not enter a review date, feedback or sign-off unless the review took place. Record actual browser, keyboard, responsive and Lighthouse results in `docs/test-log.md` after performing the checks.
