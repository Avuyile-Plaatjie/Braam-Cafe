# UX Research and Accessibility Plan

## 1. User persona

**Persona name:** Thando Mokoena (fictional persona)  
**Age range:** 21–25  
**Occupation:** University student  
**Context:** Studies and spends time around Braamfontein.

### Goals
- Find a café nearby with suitable food and drinks.
- Check the menu and indicative prices.
- Find opening hours and location information.
- Contact the café without struggling on a phone.

### Needs
- A mobile-friendly layout.
- Clear menu categories and readable prices.
- Easy-to-find contact details.
- Simple navigation and clear calls to action.

### Frustrations
- Menus that are difficult to read on small screens.
- Missing or outdated opening hours.
- Unclear contact information.
- Forms that do not explain what needs correcting.

### Design implications
- Keep navigation concise and consistent.
- Use readable typography and sufficient contrast.
- Put key information in predictable locations.
- Make buttons and form controls large enough to use comfortably.
- Provide visible validation messages.

## 2. User journey
1. Visitor opens the Home page.
2. Visitor understands the café concept and sees a clear route to the menu.
3. Visitor opens Services to review offerings.
4. Visitor opens About to learn about the café.
5. Visitor opens Contact to find practical details or submit an enquiry.

## 3. Sitemap

```text
                         BRAAM CAFÉ
                             |
       ------------------------------------------------
       |                    |             |            |
      HOME               SERVICES        ABOUT       CONTACT
       |                    |             |            |
  Introduction         Menu/offerings   Story       Contact details
  Featured items       Categories       Values      Enquiry form
  API feature           Prices*                      Location*
```
*Use clearly labelled illustrative content until details are verified.

## 4. Wireframes
Low-fidelity wireframes are supplied as SVG files in `docs/wireframes/` for Home, Services, About and Contact. They show content hierarchy and page structure rather than final visual styling. Review buddy details and sign-off are recorded in `client-and-review.md`; the buddy must complete that section after reviewing.

## 5. Accessibility checklist (WCAG 2.2 AA-informed)
| Check | Planned implementation | Verification |
|---|---|---|
| Page language | `lang="en"` on HTML element | Inspect source |
| Page titles | Unique descriptive title per page | Browser tab |
| Headings | One clear page-level heading and logical hierarchy | Inspect page |
| Keyboard access | Links and controls usable without a mouse | Tab/Shift+Tab |
| Focus visibility | Clear `:focus-visible` styling | Keyboard test |
| Colour contrast | Check text and controls against backgrounds | Contrast checker |
| Images | Useful alt text for informative images; empty alt for decorative images | Inspect every image |
| Forms | Persistent labels and clear instructions | Keyboard/screen review |
| Errors | Text explains the error and how to fix it | Submit invalid form |
| Reflow | No horizontal scrolling at 360px | Responsive browser test |
| Link purpose | Link text makes sense out of context | Inspect links |
| Motion | Avoid unnecessary animation; respect reduced-motion preference | System setting |

## 6. Issues to check and fixes to record
Do not mark a check as passed until it has actually been tested. Record each issue, the change made and the retest result in the final test log.
