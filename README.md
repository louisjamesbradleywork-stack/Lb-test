# AM Studios — Barbershop website (Maynooth)

A static, mobile-first site with no build step: `index.html`, `styles.css`, `script.js`, `assets/`.

## Before go-live: edit `CONFIG` at the top of `script.js`
- **phone / whatsapp / email / address / mapQuery**: the real shop details
- **hours / closedDates**: opening hours (these drive the "Open now" badge and the booking times)
- **services**: names, prices, durations
- **gallery**: add photos to `assets/gallery/` and list them here
- **Booking**: `bookingUrl` is set to a placeholder (fresha.com homepage). Replace it with the real Fresha link. Options:
  1. `bookingUrl`: a Fresha/Booksy link (recommended: live availability, SMS reminders, no-show deposits)
  2. `formEndpoint`: a free Formspree form URL, so requests arrive by email
  3. Leave both empty and requests open in WhatsApp, pre-filled

Also replace `https://www.amstudios.ie` in `index.html`, `robots.txt` and `sitemap.xml` with the real domain, and the street address in the JSON-LD block.

## Deploy (free)
Netlify or Cloudflare Pages: drag and drop this folder, or connect the repo. Point the `.ie` domain at it (register via Blacknight/Letshost, ~€20–30/yr; .ie needs a link to Ireland, e.g. the business address).

## After launch
- Create or claim the **Google Business Profile** and add the website link. This matters more than anything else for "barber Maynooth" searches.
- Put the website link in the Instagram bio.
