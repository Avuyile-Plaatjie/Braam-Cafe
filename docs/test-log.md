# Test Log — Braam Café

**Updated:** 10 December 2026  
**Status:** Test cases prepared. Complete the actual-result column only after running each test.

## Manual test cases
| ID | Test | Expected result | Actual result / status |
|---|---|---|---|
| TC-01 | Open Home page | Page loads and layout is intact | Not yet executed |
| TC-02 | Select Menu navigation link | Menu page opens | Not yet executed |
| TC-03 | Select Our Story navigation link | About page opens | Not yet executed |
| TC-04 | Select Contact navigation link | Contact page opens | Not yet executed |
| TC-05 | View all pages at 360px width | No horizontal scrolling; content reflows | Not yet executed |
| TC-06 | View at 768px width | Tablet layout adapts appropriately | Not yet executed |
| TC-07 | View at desktop width | Content uses available space appropriately | Not yet executed |
| TC-08 | Navigate using keyboard only | Links and controls are reachable; focus is visible | Not yet executed |
| TC-09 | Submit empty contact form | Required-field messages appear and first invalid field receives focus | Not yet executed |
| TC-10 | Submit invalid email | Email error is displayed and announced | Not yet executed |
| TC-11 | Submit valid-looking contact form | Validation success message appears; no message is actually sent | Not yet executed |
| TC-12 | Load homepage with internet access | Weather loading state changes to current weather | Not yet executed |
| TC-13 | Load homepage with network unavailable | Friendly weather error and retry control appear | Not yet executed |
| TC-14 | Activate weather retry | Weather request is attempted again | Not yet executed |

## Automated Jest tests
Six unit tests are provided in `tests/validation.test.js` for email validation and contact form validation.

Run:
```bash
npm install
npm test
```


