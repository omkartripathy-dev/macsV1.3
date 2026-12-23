# Maa Advance Computing Solutions (MACS) website

A static website. No build step. Upload every file in this folder to GitHub Pages (repository root) and it works.

## What to edit
Everything you will normally change is in **site-data.js** (open it in any text editor):
- offer banner, owner / since / email / warranty (shown only if filled)
- your exact Google Maps link and Google review link
- products (name, price, stock label, specs, featured)
- reviews, photos (gallery), price guide, repair tracking list
- pincodes where you do home visits
- optional: a form service so every booking is also saved (Formspree, Web3Forms or Google Apps Script)
- optional: a Google Sheet (published as CSV) for products and repair status

Anything left empty ("" or []) is hidden or skipped. Photos: create a folder called `photos` and use `photos/name.jpg`.

## Files
index.html, style.css, script.js, site-data.js (main) / 404.html (page not found) / sw.js (works with weak connection) /
manifest.webmanifest, icons, og.png, robots.txt (extras)

## Deploy on GitHub Pages
1. Create a repository, upload all files to the root.
2. Settings > Pages > Deploy from a branch > main > / (root).
3. Wait a minute, open the address GitHub shows. Press Ctrl+F5 after updates (browsers cache icons).

## Good to do next
- Create a Google Business Profile for the shop and paste its links into site-data.js.
- Replace the example products with your real stock and prices.
- Ask a Hindi and an Odia speaker to read the translations.

## Request IDs and status tracking (how it works)
1. A customer books a repair or sends a product enquiry. The site makes an ID such as `MACS-261221-K7QD`.
2. The ID is shown to the customer (with Copy and Track buttons) and is written at the top of the WhatsApp message you receive, so you both have the same ID.
3. To give a status: open `owner.html`, type the ID, choose the status, and either paste the row into your Google Sheet or the line into `site-data.js`. The same page makes a WhatsApp message with a tracking link for the customer.
4. The customer opens the link (or enters the ID in the "Track your repair" section) and sees the timeline.
Until you add a status, the customer sees "Request created" with a button to send the message again.

### Setting up the Google Sheet (recommended)
- Create a sheet with the columns `ref, device, status, note, updated` (see `tracking-template.csv`).
- File > Share > Publish to web > choose the sheet and "Comma-separated values (.csv)" > Publish. Copy the link into `trackingCsv` in `site-data.js`.
- The published sheet is public. Never put names or phone numbers in it. Google can take a few minutes to publish a change.
- `owner.html` is not linked from the website and is hidden from search engines, but anyone with the address can open it. It only builds text; it cannot change anything on the site.

## Saving every request in a Google Sheet (optional)
Open `google-apps-script.gs`, follow the 3 steps at the top, and paste the web app URL into `formEndpoint` in `site-data.js`.
Every booking and product enquiry then also becomes a row (with its ID) in your sheet. WhatsApp still opens for the customer.
Formspree and Web3Forms addresses work in the same place.
