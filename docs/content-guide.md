# Braam Café — Content Update Guide

This is a handover guide for a café owner or future site maintainer.

## Pages and content ownership
| Page | Purpose | Content to maintain | Suggested owner |
|---|---|---|---|
| Home | Introduce the café and guide visitors | Main headline, short introduction, featured items, hero image | Business owner |
| Services | Explain what the café offers | Menu categories, item descriptions, prices, availability | Manager |
| About | Explain the café's story and values | Business story, team information, photographs | Business owner |
| Contact | Help customers reach or visit the café | Address, phone, email, opening hours, form instructions | Manager |

## How to update text
1. Open the relevant `.html` file in VS Code.
2. Find the text between the relevant HTML tags.
3. Replace only the text content; keep the surrounding tags intact.
4. Save the file.
5. Preview the page in a browser at mobile and desktop widths.
6. Check spelling, links and layout before publishing.

## How to update an image
1. Use an image the business owns or has permission to use.
2. Save it in the `images/` folder with a short descriptive filename.
3. Update the image `src` attribute in the relevant HTML page.
4. Write concise alternative text describing the meaningful content of the image. If the image is purely decorative, use `alt=""`.
5. Check that the image loads and does not distort the layout.

## How to update menu items and prices
1. Open `services.html`.
2. Find the relevant menu item.
3. Update its name, description and price together.
4. Confirm the price and availability with the business owner before publishing.
5. Check the page on a narrow mobile screen.

## How to update contact details and opening hours
1. Open `contact.html`.
2. Replace the illustrative details with verified business information.
3. Update any repeated contact details in the footer on all pages.
4. Test telephone and email links.

## Publishing changes
Commit changes to the connected Git repository and deploy through the configured hosting platform. Confirm the live website reflects the update.

## Important
The current project form is front-end validation only. It will not deliver enquiries unless a backend or approved form-handling service is configured.
