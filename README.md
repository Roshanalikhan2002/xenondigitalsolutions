# Xenon Digital Solutions

Premium multi-page website for Xenon Digital Solutions, built with Next.js, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form

The contact page and the chat box post to `POST /api/contact`, handled by the Cloudflare Worker in `worker/index.js`. The Worker forwards each inquiry to the Google Apps Script in `contact-webhook.gs`, which saves it to a Google Sheet and emails the team.

- Worker secrets: `CONTACT_WEBHOOK_URL` and `CONTACT_WEBHOOK_SECRET`. The same secret is stored in the script's properties as `SECRET`.
- Without them, or if the script does not answer `{"ok": true}`, the visitor sees an error with the email address and WhatsApp number.
- `npm run dev` has no Worker, so sending always fails there. Use `npx wrangler dev` to test the form.
- Optional build variables: `BOOKING_URL` for consultation booking, `NEXT_PUBLIC_CONTACT_EMAIL` for a public inbox, and social URLs.

## SEO

- Per-page metadata and Open Graph image
- `sitemap.xml` and `robots.txt`
- Organization/ProfessionalService JSON-LD on the root layout

Set `NEXT_PUBLIC_SITE_URL` to the production domain before launch.
